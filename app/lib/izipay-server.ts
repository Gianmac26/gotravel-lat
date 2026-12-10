// Solo servidor: nunca importar desde un Client Component (usa claves secretas).
//
// Izipay Perú — Formulario incrustado / API REST V4 (plataforma "Mi Cuenta Web").
// Doc oficial: https://secure.micuentaweb.pe/doc/es-PE/rest/V4.0/javascript/guide/embedded/keys.html
// Ejemplos oficiales: https://github.com/izipay-pe (Server-FormToken-Javascript, Embedded-PaymentForm-React)
//
// Claves: Back Office Vendedor (secure.micuentaweb.pe) → Configuración → Tienda → Claves de API REST.
//   IZIPAY_USERNAME   Usuario (identificador de la tienda, numérico)
//   IZIPAY_PASSWORD   Contraseña de test (testpassword_...) o producción (prodpassword_...)
//   IZIPAY_PUBLIC_KEY Clave pública JavaScript (va al navegador, no es secreta)
//   IZIPAY_HMAC_KEY   Clave HMAC-SHA-256 (firma del retorno del navegador)
//
// Firma (kr-hash):
//   - Retorno del navegador (KR.onSubmit): HMAC-SHA256(kr-answer, IZIPAY_HMAC_KEY), kr-hash-key = "sha256_hmac"
//   - IPN (servidor a servidor):           HMAC-SHA256(kr-answer, IZIPAY_PASSWORD), kr-hash-key = "password"

import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { PAYMENTS, type IzipayPlanKey } from "./payments";

const API_URL = process.env.IZIPAY_API_URL || "https://api.micuentaweb.pe";
export const IZIPAY_STATIC_URL = "https://static.micuentaweb.pe";

export const MAX_SOLICITANTES = 6;

export function izipayConfigured(): boolean {
  return Boolean(
    process.env.IZIPAY_USERNAME &&
      process.env.IZIPAY_PASSWORD &&
      process.env.IZIPAY_PUBLIC_KEY &&
      process.env.IZIPAY_HMAC_KEY,
  );
}

export function izipayPublicKey(): string {
  return process.env.IZIPAY_PUBLIC_KEY || "";
}

/** Producto del catálogo. El monto sale siempre de aquí, nunca del navegador. */
export function productoCheckout(key: string | undefined | null) {
  if (!key || !Object.prototype.hasOwnProperty.call(PAYMENTS.izipay.links, key)) return null;
  const k = key as IzipayPlanKey;
  const p = PAYMENTS.izipay.links[k];
  return { id: k, label: p.label as string, amount: p.amount as number, currency: "PEN" as const };
}

/** GV-AAAAMMDD-xxxxx (hora Lima). */
export function nuevoOrderId(): string {
  const lima = new Date(Date.now() - 5 * 60 * 60 * 1000);
  const ymd = lima.toISOString().slice(0, 10).replace(/-/g, "");
  return `GV-${ymd}-${randomBytes(4).toString("hex").slice(0, 5)}`;
}

export type DatosCliente = {
  nombre: string;
  email: string;
  whatsapp: string;
  pais: string;
};

export async function crearFormToken(params: {
  orderId: string;
  producto: NonNullable<ReturnType<typeof productoCheckout>>;
  cantidad: number;
  cliente: DatosCliente;
}): Promise<string> {
  const { orderId, producto, cantidad, cliente } = params;
  const total = producto.amount * cantidad;
  const auth = Buffer.from(`${process.env.IZIPAY_USERNAME}:${process.env.IZIPAY_PASSWORD}`).toString("base64");
  const [firstName, ...rest] = cliente.nombre.split(/\s+/);

  const body = {
    amount: Math.round(total * 100), // céntimos
    currency: producto.currency,
    orderId,
    customer: {
      email: cliente.email,
      reference: cliente.whatsapp,
      billingDetails: {
        firstName: firstName || cliente.nombre,
        lastName: rest.join(" ") || undefined,
        cellPhoneNumber: cliente.whatsapp,
        language: "ES",
      },
    },
    // Viaja en la IPN: así no dependemos de una base de datos para saber quién pagó.
    metadata: {
      productoId: producto.id,
      cantidad: String(cantidad),
      nombre: cliente.nombre,
      whatsapp: cliente.whatsapp,
      pais: cliente.pais,
    },
  };

  const res = await fetch(`${API_URL}/api-payment/V4/Charge/CreatePayment`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => null)) as
    | { status?: string; answer?: { formToken?: string; errorCode?: string; errorMessage?: string } }
    | null;

  if (!res.ok || data?.status !== "SUCCESS" || !data.answer?.formToken) {
    console.error("[izipay] CreatePayment falló", {
      httpStatus: res.status,
      errorCode: data?.answer?.errorCode,
      errorMessage: data?.answer?.errorMessage,
      orderId,
    });
    throw new Error("izipay_create_payment_failed");
  }
  return data.answer.formToken;
}

function hmacHex(data: string, key: string): string {
  return createHmac("sha256", key).update(data, "utf8").digest("hex");
}

function igualSeguro(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

/** Verifica kr-hash. origen "navegador" usa la clave HMAC; "ipn" usa la contraseña. */
export function verificarFirma(krAnswer: string, krHash: string, origen: "navegador" | "ipn"): boolean {
  const key = origen === "ipn" ? process.env.IZIPAY_PASSWORD : process.env.IZIPAY_HMAC_KEY;
  if (!key || !krAnswer || !krHash) return false;
  return igualSeguro(hmacHex(krAnswer, key), krHash.toLowerCase());
}

export type RespuestaIzipay = {
  orderStatus?: string; // PAID | UNPAID | RUNNING | PARTIALLY_PAID | ABANDONED
  orderDetails?: { orderId?: string; orderTotalAmount?: number; orderCurrency?: string; metadata?: Record<string, string> };
  customer?: { email?: string; reference?: string; billingDetails?: { firstName?: string; cellPhoneNumber?: string } };
  transactions?: { uuid?: string; status?: string; amount?: number; currency?: string; metadata?: Record<string, string> }[];
};

/**
 * Comprobante firmado para /pago/exito. Evita que alguien muestre "pago exitoso"
 * escribiendo un número de orden en la URL.
 */
export function firmarComprobante(orderId: string, total: number, plan: string): string {
  const key = process.env.IZIPAY_HMAC_KEY || "";
  return hmacHex(`comprobante|${orderId}|${total}|${plan}`, key).slice(0, 32);
}

export function comprobanteValido(orderId: string, total: number, plan: string, firma: string): boolean {
  if (!process.env.IZIPAY_HMAC_KEY || !orderId || !firma) return false;
  return igualSeguro(firmarComprobante(orderId, total, plan), firma);
}

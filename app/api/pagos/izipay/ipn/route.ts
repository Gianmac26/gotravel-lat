import { notificarPago } from "../../../../lib/notificar-pago";
import { productoCheckout, verificarFirma, type RespuestaIzipay } from "../../../../lib/izipay-server";

export const dynamic = "force-dynamic";

/**
 * IPN de Izipay (servidor a servidor). Es la ÚNICA fuente de verdad de un pago.
 * Configurar en Back Office Vendedor → Configuración → Reglas de notificación →
 * "URL de notificación al final del pago" (API REST): https://www.goviaje.uk/api/pagos/izipay/ipn
 * Llega como application/x-www-form-urlencoded con kr-answer, kr-hash, kr-hash-key (= "password").
 */
export async function POST(request: Request) {
  let krAnswer = "";
  let krHash = "";
  try {
    const form = await request.formData();
    krAnswer = String(form.get("kr-answer") ?? "");
    krHash = String(form.get("kr-hash") ?? "");
  } catch {
    return new Response("bad request", { status: 400 });
  }

  if (!verificarFirma(krAnswer, krHash, "ipn")) {
    console.error("[izipay-ipn] firma inválida");
    return new Response("invalid signature", { status: 400 });
  }

  let answer: RespuestaIzipay;
  try {
    answer = JSON.parse(krAnswer) as RespuestaIzipay;
  } catch {
    return new Response("bad answer", { status: 400 });
  }

  const orderId = answer.orderDetails?.orderId ?? "";
  if (answer.orderStatus !== "PAID") {
    console.log("[izipay-ipn] orden sin pagar", { orderId, status: answer.orderStatus });
    return new Response("OK");
  }

  const tx = answer.transactions?.[0];
  const meta = answer.orderDetails?.metadata ?? tx?.metadata ?? {};
  const producto = productoCheckout(meta.productoId);
  const cantidad = Number(meta.cantidad) || 1;
  const totalCentimos = answer.orderDetails?.orderTotalAmount ?? tx?.amount ?? 0;

  const montoOk = !!producto && totalCentimos === producto.amount * cantidad * 100;
  if (!montoOk) {
    // Pagado pero con un producto o monto que no cuadra con el catálogo: se aparta para revisión manual.
    console.error("[izipay-ipn] monto no coincide con el catálogo", { orderId, productoId: meta.productoId, totalCentimos });
  }

  await notificarPago({
    evento: montoOk ? "pago_confirmado" : "pago_en_revision",
    idempotencyKey: orderId,
    pasarela: "izipay",
    transaccionId: tx?.uuid ?? "",
    producto: {
      id: producto?.id ?? String(meta.productoId ?? ""),
      nombre: producto?.label ?? "",
      precioUnitario: producto?.amount ?? 0,
    },
    cantidad,
    moneda: answer.orderDetails?.orderCurrency ?? "PEN",
    total: totalCentimos / 100,
    cliente: {
      nombre: meta.nombre ?? "",
      email: answer.customer?.email ?? "",
      whatsapp: meta.whatsapp ?? answer.customer?.reference ?? "",
      pais: meta.pais ?? "",
    },
    fecha: new Date().toISOString(),
  });

  return new Response("OK");
}

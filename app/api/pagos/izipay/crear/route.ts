import {
  MAX_SOLICITANTES,
  crearFormToken,
  izipayConfigured,
  izipayPublicKey,
  nuevoOrderId,
  productoCheckout,
} from "../../../../lib/izipay-server";

export const dynamic = "force-dynamic";

const PAISES = ["Perú", "Colombia", "México", "Ecuador", "Otro"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const E164_RE = /^\+[1-9]\d{7,14}$/;

/** Crea la transacción en Izipay y devuelve el formToken para pintar el formulario. */
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_IZIPAY_CHECKOUT !== "on" || !izipayConfigured()) {
    return Response.json({ error: "checkout_desactivado" }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "datos_invalidos" }, { status: 400 });

  const producto = productoCheckout(String(body.plan ?? ""));
  const nombre = String(body.nombre ?? "").trim().replace(/\s+/g, " ");
  const email = String(body.email ?? "").trim().toLowerCase();
  const whatsapp = String(body.whatsapp ?? "").replace(/[\s()-]/g, "");
  const pais = String(body.pais ?? "");
  const cantidad = Number(body.cantidad);
  const terminos = body.terminos === true;

  const errores: string[] = [];
  if (!producto) errores.push("plan");
  if (nombre.length < 3 || nombre.length > 80) errores.push("nombre");
  if (!EMAIL_RE.test(email) || email.length > 120) errores.push("email");
  if (!E164_RE.test(whatsapp)) errores.push("whatsapp");
  if (!PAISES.includes(pais)) errores.push("pais");
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > MAX_SOLICITANTES) errores.push("cantidad");
  if (!terminos) errores.push("terminos");
  if (errores.length || !producto) return Response.json({ error: "datos_invalidos", campos: errores }, { status: 400 });

  const orderId = nuevoOrderId();
  try {
    const formToken = await crearFormToken({ orderId, producto, cantidad, cliente: { nombre, email, whatsapp, pais } });
    return Response.json({ formToken, publicKey: izipayPublicKey(), orderId, total: producto.amount * cantidad });
  } catch {
    return Response.json({ error: "pasarela_no_disponible" }, { status: 502 });
  }
}

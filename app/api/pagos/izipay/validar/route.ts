import {
  firmarComprobante,
  productoCheckout,
  verificarFirma,
  type RespuestaIzipay,
} from "../../../../lib/izipay-server";

export const dynamic = "force-dynamic";

/**
 * Retorno del navegador (KR.onSubmit). Verifica la firma con la clave HMAC y, si el pago
 * figura como PAID, entrega un comprobante firmado para /pago/exito.
 * La confirmación definitiva del pago (y el aviso al webhook) la hace la IPN.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { "kr-answer"?: string; "kr-hash"?: string } | null;
  const krAnswer = body?.["kr-answer"] ?? "";
  const krHash = body?.["kr-hash"] ?? "";

  if (!verificarFirma(krAnswer, krHash, "navegador")) {
    return Response.json({ ok: false, error: "firma_invalida" }, { status: 400 });
  }

  let answer: RespuestaIzipay;
  try {
    answer = JSON.parse(krAnswer) as RespuestaIzipay;
  } catch {
    return Response.json({ ok: false, error: "respuesta_invalida" }, { status: 400 });
  }

  const orderId = answer.orderDetails?.orderId ?? "";
  const meta = answer.orderDetails?.metadata ?? answer.transactions?.[0]?.metadata ?? {};
  const producto = productoCheckout(meta.productoId);
  const cantidad = Number(meta.cantidad) || 1;
  const totalCentimos = answer.orderDetails?.orderTotalAmount ?? 0;

  if (answer.orderStatus !== "PAID" || !producto || totalCentimos !== producto.amount * cantidad * 100) {
    return Response.json({ ok: false, error: "pago_no_confirmado", orderId }, { status: 402 });
  }

  const total = producto.amount * cantidad;
  return Response.json({
    ok: true,
    orderId,
    plan: producto.id,
    total,
    firma: firmarComprobante(orderId, total, producto.id),
  });
}

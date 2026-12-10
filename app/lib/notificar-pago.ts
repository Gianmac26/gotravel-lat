// Solo servidor. Avisa de un pago confirmado (por IPN) a un webhook externo (n8n, Make, Zapier...).
// Contrato documentado en docs/izipay-checkout.md. Si PAGOS_WEBHOOK_URL no está configurado,
// el pago queda solo en el log de Vercel y en el panel de Izipay.

export type PagoConfirmado = {
  // "pago_en_revision": pagado según Izipay, pero el producto o el monto no cuadran con el catálogo.
  // No entregar el servicio automáticamente: revisar a mano en el panel de Izipay.
  evento: "pago_confirmado" | "pago_en_revision";
  idempotencyKey: string; // = orderId. La IPN puede llegar más de una vez: deduplicar por este valor.
  pasarela: "izipay";
  transaccionId: string;
  producto: { id: string; nombre: string; precioUnitario: number };
  cantidad: number;
  moneda: string;
  total: number;
  cliente: { nombre: string; email: string; whatsapp: string; pais: string };
  fecha: string;
};

export async function notificarPago(pago: PagoConfirmado): Promise<void> {
  // Log estructurado (sin datos de tarjeta: nunca pasan por nuestro servidor).
  console.log(`[${pago.evento}]`, JSON.stringify({ ...pago, cliente: { ...pago.cliente, email: "***" } }));

  const url = process.env.PAGOS_WEBHOOK_URL;
  if (!url) return;

  for (let intento = 1; intento <= 3; intento++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goviaje-secret": process.env.PAGOS_WEBHOOK_SECRET || "",
        },
        body: JSON.stringify(pago),
        cache: "no-store",
      });
      if (res.ok) return;
      console.error(`[pago_confirmado] webhook respondió ${res.status} (intento ${intento})`);
    } catch (err) {
      console.error(`[pago_confirmado] webhook falló (intento ${intento})`, err);
    }
    await new Promise((r) => setTimeout(r, 500 * 2 ** intento));
  }
  console.error("[pago_confirmado] webhook sin respuesta tras 3 intentos", pago.idempotencyKey);
}

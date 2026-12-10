# Checkout integrado de Izipay

El cliente elige su plan, llena sus datos y paga dentro de goviaje.uk con tarjeta, Yape, Plin o QR
(formulario incrustado de Izipay, API REST V4). Reemplaza los links de pago, que vencen el 31/12/2026.

## Cómo funciona

1. Botón "Pagar" de cualquier plan → `/checkout?plan=<clave>` (claves en `app/lib/payments.ts`).
2. El cliente llena nombre, correo, país, WhatsApp, n.º de solicitantes y acepta los Términos.
3. `POST /api/pagos/izipay/crear` valida los datos, calcula el monto **desde el catálogo** (nunca desde el
   navegador) y pide a Izipay un `formToken`. Los datos del cliente viajan como `metadata` de la transacción.
4. El formulario de Izipay se pinta en la página. Los datos de tarjeta nunca pasan por nuestro servidor.
5. Al pagar, `POST /api/pagos/izipay/validar` verifica la firma (`kr-hash`, clave HMAC) y redirige a
   `/pago/exito` con un comprobante firmado. Ahí se dispara `purchase` (GA4 / Meta) una sola vez por orden.
6. Izipay llama a `POST /api/pagos/izipay/ipn` (firma con la contraseña). **Es la única confirmación real.**
   Si `PAGOS_WEBHOOK_URL` está configurado, se envía el evento `pago_confirmado` (contrato abajo).
   Siempre queda un log `[pago_confirmado]` en Vercel → Logs.

Número de orden: `GV-AAAAMMDD-xxxxx`. Precio por solicitante, de 1 a 6 solicitantes.

## Activación (pasos para Gian)

1. **Pedir a Izipay** la activación de la *pasarela web con formulario incrustado (API REST V4)* para el
   comercio, con Yape, Plin y QR, y acceso al **Back Office Vendedor** (https://secure.micuentaweb.pe).
2. En el Back Office Vendedor → Configuración → Tienda → **Claves de API REST**, copiar las claves **de test**.
3. En el mismo Back Office → Configuración → **Reglas de notificación** → "URL de notificación al final del
   pago" (API REST), poner para test y producción: `https://www.goviaje.uk/api/pagos/izipay/ipn`.
4. En Vercel → proyecto → Settings → **Environment Variables**, crear (entorno *Preview* primero):
   `IZIPAY_USERNAME`, `IZIPAY_PASSWORD`, `IZIPAY_PUBLIC_KEY`, `IZIPAY_HMAC_KEY` y
   `NEXT_PUBLIC_IZIPAY_CHECKOUT=on`. Volver a desplegar el preview.
5. Probar en el preview con las tarjetas de prueba de Izipay (aprobada y rechazada).
6. Cuando todo funcione: cargar las claves **de producción** en el entorno *Production*, poner
   `NEXT_PUBLIC_IZIPAY_CHECKOUT=on` y redeploy. Sin el interruptor, el sitio sigue con los links de pago.

Si falta cualquier clave, `/checkout` redirige al link de pago del plan: el sitio nunca queda sin forma de pagar.

## Contrato del webhook `pago_confirmado`

`POST PAGOS_WEBHOOK_URL` con header `x-goviaje-secret: PAGOS_WEBHOOK_SECRET`:

```json
{
  "evento": "pago_confirmado",
  "idempotencyKey": "GV-20261210-ab12c",
  "pasarela": "izipay",
  "transaccionId": "uuid de Izipay",
  "producto": { "id": "preferente", "nombre": "Plan Preferente", "precioUnitario": 350 },
  "cantidad": 2,
  "moneda": "PEN",
  "total": 700,
  "cliente": { "nombre": "", "email": "", "whatsapp": "+51...", "pais": "Perú" },
  "fecha": "ISO-8601"
}
```

Si el producto o el monto no cuadran con el catálogo, llega `"evento": "pago_en_revision"` con el mismo formato: no entregar el servicio automáticamente, revisar en el panel de Izipay.

La IPN puede llegar más de una vez: deduplicar por `idempotencyKey`. Si el webhook falla, se reintenta 3 veces.

## Fuera de alcance de esta versión

- PayPal (USD) integrado: siguen los botones alojados actuales.
- Descuento grupal automático (20 % para 2 personas): hoy se gestiona por WhatsApp.
- Boleta o factura electrónica.

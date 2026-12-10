// Todos los links de Izipay vencen el 31/12/2026 23:59 (hora Lima, UTC-5).
// Cuando AMG Comunica reciba credenciales propias de Izipay, solo cambian las URLs aquí.
export const PAYMENTS = {
  izipay: {
    merchantDescriptor: "IZI*MARCALCORP",
    // ISO 8601 con offset Lima (UTC-5)
    expiresAt: "2026-12-31T23:59:00-05:00",
    links: {
      estandar: {
        label: "Plan Estándar",
        amount: 250,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7hwft2utu",
      },
      preferente: {
        label: "Plan Preferente",
        amount: 350,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7euxi91if",
      },
      premium: {
        label: "Plan Premium",
        amount: 450,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7hna6ea8v",
      },
      renovacion: {
        label: "Renovación de Visa",
        amount: 350,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7sckeay1k",
      },
      adelanto: {
        label: "Adelanto de Cita",
        amount: 500,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7nhbmrrfu",
        addon: true,
      },
      // Visa Canadá — reemplazar TODO_ con los links reales de Izipay
      canadaBasico: {
        label: "Plan Básico - Visa Canadá",
        amount: 350,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7lowx9sz0",
      },
      canadaSmart: {
        label: "Plan Smart - Visa Canadá",
        amount: 450,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7idbaykp8",
      },
      canadaPremium: {
        label: "Plan Premium - Visa Canadá",
        amount: 550,
        currency: "PEN",
        url: "https://checkout.izipay.pe/link/29e9e7nuspftmz",
      },
      // Visa de Estudiante y Visa de Trabajo (links creados el 10/12/2026, tipo General, vencen 31/12/2026).
      estudianteBasico: { label: "Servicio Básico - Visa de Estudiante", amount: 580, currency: "PEN", url: "https://checkout.izipay.pe/link/29e9e7l7z5oxj1" },
      estudianteEstandar: { label: "Servicio Estándar - Visa de Estudiante", amount: 780, currency: "PEN", url: "https://checkout.izipay.pe/link/29e9e7ihmcdau8" },
      estudiantePremium: { label: "Servicio Premium - Visa de Estudiante", amount: 1180, currency: "PEN", url: "https://checkout.izipay.pe/link/29e9e7i7ttv4zo" },
      trabajoBasico: { label: "Servicio Básico - Visa de Trabajo", amount: 690, currency: "PEN", url: "https://checkout.izipay.pe/link/29e9e79hvpuvel" },
      trabajoEstandar: { label: "Servicio Estándar - Visa de Trabajo", amount: 980, currency: "PEN", url: "https://checkout.izipay.pe/link/29e9e7ijiywg29" },
      trabajoPremium: { label: "Servicio Premium - Visa de Trabajo", amount: 1480, currency: "PEN", url: "https://checkout.izipay.pe/link/29e9e73becit7g" },
    },
  },
  paypal: {
    // Hosted Button (no REST API). clientId "BAA..." solo identifica el comercio al cargar el SDK.
    clientId: "BAARx7f9jXhttLnr1zRiClkt_HVzrvkDm34v19WVfZgnDjFjX1Hq3VM8YDTZz8ODAXq3YA6IdF_vcDr1Cw",
    // IDs de los botones alojados en PayPal (configurados desde el panel PayPal — 27/09/2026)
    buttonIds: {
      estandar:   "LXNR3V4RJX84U",
      preferente: "CP8C9FAAMK48U",
      premium:    "AW9E474GM7HVS",
      renovacion: "96EGGFKC28BVE",
      adelanto:   "STG7DBHANW8HE",
    },
    // Precios USD exactos que coinciden con cada Hosted Button
    usdAmounts: {
      estandar:   70,
      preferente: 110,
      premium:    150,
      renovacion: 110,
      adelanto:   150,
    },
  },
} as const;

export type IzipayPlanKey = keyof typeof PAYMENTS.izipay.links;

/** Devuelve true si los links de Izipay siguen vigentes. */
export function izipayLinksActive(): boolean {
  return Date.now() < new Date(PAYMENTS.izipay.expiresAt).getTime();
}

/**
 * Checkout integrado de Izipay (formulario incrustado, API REST V4).
 * Se enciende con NEXT_PUBLIC_IZIPAY_CHECKOUT=on en Vercel, después de cargar las claves
 * IZIPAY_* (ver docs/izipay-checkout.md). Apagado: los CTA siguen usando los links de pago.
 */
export const IZIPAY_CHECKOUT_ENABLED = process.env.NEXT_PUBLIC_IZIPAY_CHECKOUT === "on";

/** Destino del botón "Pagar" de un plan: checkout propio (si está encendido) o link de Izipay. */
export function izipayPay(key: IzipayPlanKey): { available: boolean; href: string; external: boolean } {
  if (IZIPAY_CHECKOUT_ENABLED) {
    return { available: true, href: `/checkout?plan=${key}`, external: false };
  }
  const url: string = PAYMENTS.izipay.links[key].url;
  return { available: izipayLinksActive() && !url.startsWith("TODO_"), href: url, external: true };
}

/**
 * Precios (S/) de los planes de Visa de Estudiante y Visa de Trabajo (definidos por Gian, 10 dic 2026).
 * El plan Estándar es el que se busca vender: Básico funciona como opción de entrada y Premium como ancla alta.
 * Si un monto es null, la tarjeta muestra "Cotiza según tu caso" y el botón abre WhatsApp.
 * Los links de pago se configuran en lib/payments.ts (claves estudiante* y trabajo*).
 */
export const PRECIOS_ESTUDIANTE = { basico: 580, estandar: 780, premium: 1180 } as const;

export const PRECIOS_TRABAJO = { basico: 690, estandar: 980, premium: 1480 } as const;

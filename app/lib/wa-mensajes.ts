// Mensajes prellenados de WhatsApp para los CTA genéricos (header, footer y botones generales de cada página).
// Los mensajes específicos (cotización de plan, rechazo previo, arraigo, excepción por visa vigente,
// comprobante de pago) viven en cada página y NO se reemplazan: le dan al bot un contexto más preciso.
import { EMPRESA } from "./empresa";

export const WA_MENSAJES = {
  general: "Hola, quiero información sobre sus servicios de asesoría de visas.",
  usa: "Hola, quiero info sobre la visa de EE.UU.",
  canada: "Hola, quiero info sobre la visa de Canadá.",
  estudianteUsa: "Hola, quiero info sobre la visa de estudiante F-1 para EE.UU.",
  trabajoUsa: "Hola, quiero info sobre la visa de trabajo para EE.UU.",
  estudianteCanada: "Hola, quiero info sobre el permiso de estudio para Canadá.",
  trabajoCanada: "Hola, quiero info sobre el permiso de trabajo para Canadá.",
  cliente: "Hola, ya soy cliente y tengo una consulta sobre mi trámite.",
} as const;

export function waUrl(text: string) {
  return `${EMPRESA.whatsappHref}?text=${encodeURIComponent(text)}`;
}

const enRuta = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);

/** Mensaje genérico según la ruta: /visa-usa, /visa-canada, /visa-estudiante-usa, /visa-trabajo-usa, /visa-estudiante-canada, /visa-trabajo-canada, /gracias (clientes); cualquier otra → general. */
export function waMensajePorRuta(pathname: string | null) {
  const p = pathname || "/";
  if (enRuta(p, "/visa-usa")) return WA_MENSAJES.usa;
  if (enRuta(p, "/visa-canada")) return WA_MENSAJES.canada;
  if (enRuta(p, "/visa-estudiante-usa")) return WA_MENSAJES.estudianteUsa;
  if (enRuta(p, "/visa-trabajo-usa")) return WA_MENSAJES.trabajoUsa;
  if (enRuta(p, "/visa-estudiante-canada")) return WA_MENSAJES.estudianteCanada;
  if (enRuta(p, "/visa-trabajo-canada")) return WA_MENSAJES.trabajoCanada;
  if (enRuta(p, "/gracias")) return WA_MENSAJES.cliente;
  return WA_MENSAJES.general;
}

import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import GuideCards from "../components/GuideCards";
import { wa, JsonLd, StickyMobileBar, landingJsonLd, type LandingPlan } from "../components/landing/LandingUI";
import {
  Hero,
  Steps,
  DataTable,
  AlertCards,
  SiNo,
  Filtro,
  Planes,
  Faq,
  CtaFinal,
  Fuente,
} from "../components/landing/Secciones";
import { WA_MENSAJES } from "../lib/wa-mensajes";
import { PRECIOS_TRABAJO } from "../lib/precios-estudio-trabajo";

const SERVICE = "visa-trabajo-usa" as const;
const URL = "https://goviaje.uk/visa-trabajo-usa";
const ACTUALIZADO = "diciembre de 2026";
const WA_GENERAL = wa(WA_MENSAJES.trabajoUsa);

const FUENTES = [
  { href: "https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html", label: "travel.state.gov (visas de trabajo temporal)" },
  { href: "https://www.uscis.gov/working-in-the-united-states/temporary-workers", label: "USCIS (trabajadores temporales)" },
];

const PLANES: LandingPlan[] = [
  {
    name: "Básico",
    amount: PRECIOS_TRABAJO.basico,
    featured: false,
    items: [
      "Evaluación de tu oferta y de la categoría de visa que te corresponde",
      "Asesoría en el llenado del DS-160",
      "Checklist documental para tu entrevista",
      "Resolución de dudas por WhatsApp hasta tu cita",
    ],
    wa: wa("Hola GoViaje, ya tengo una oferta de empleo en EE. UU. y quiero contratar el servicio Básico para visa de trabajo."),
    izipayKey: "trabajoBasico",
  },
  {
    name: "Estándar",
    amount: PRECIOS_TRABAJO.estandar,
    badge: "Recomendado",
    featured: true,
    items: [
      "Todo lo del servicio Básico",
      "Revisión documental completa: I-797, contrato, títulos y experiencia",
      "Verificación de señales de alerta en tu oferta de empleo",
      "Acompañamiento en el pago de la visa y la cita",
      "Guía de preguntas frecuentes de la entrevista de trabajo",
      "Soporte continuo hasta la entrevista",
    ],
    wa: wa("Hola GoViaje, ya tengo una oferta de empleo en EE. UU. y quiero contratar el servicio Estándar para visa de trabajo."),
    izipayKey: "trabajoEstandar",
  },
  {
    name: "Premium",
    amount: PRECIOS_TRABAJO.premium,
    featured: false,
    items: [
      "Todo lo del servicio Estándar",
      "Simulacro de entrevista consular con preguntas reales",
      "Revisión final del expediente por el asesor principal",
      "Orientación si te entregan el formulario 221(g)",
      "Atención prioritaria con el asesor principal",
    ],
    wa: wa("Hola GoViaje, ya tengo una oferta de empleo en EE. UU. y quiero contratar el servicio Premium para visa de trabajo."),
    izipayKey: "trabajoPremium",
  },
];

const FAQS = [
  {
    q: "¿Puedo conseguir una visa de trabajo para EE. UU. sin oferta de empleo?",
    a: "En la práctica, no. Las visas de trabajo temporal (H-1B, H-2A, H-2B, L-1, O-1) requieren que un empleador o patrocinador de EE. UU. presente primero una petición ante USCIS. Sin esa petición aprobada no puedes solicitar la visa.",
  },
  {
    q: "¿Puedo ir con visa de turista y buscar trabajo allá?",
    a: "No es recomendable. Con visa B1/B2 no puedes trabajar en EE. UU., y declarar un viaje de turismo con la intención de trabajar puede considerarse una falsa declaración, con consecuencias para futuras solicitudes.",
  },
  {
    q: "¿Cuánto cuesta la visa de trabajo?",
    a: "La tasa de solicitud para visas basadas en petición (H, L, O) es de USD 205, y puede aplicarse la Visa Integrity Fee de USD 250 si se emite la visa. Las tasas de la petición ante USCIS las paga el empleador.",
  },
  {
    q: "¿Qué es la lotería de la H-1B?",
    a: "La H-1B tiene un cupo anual. Los empleadores registran a sus candidatos y USCIS selecciona quiénes pueden presentar la petición. Desde la temporada 2027, la selección da más peso a los salarios más altos.",
  },
  {
    q: "¿Qué pasó con el pago de USD 100,000 de la H-1B?",
    a: "Desde septiembre de 2025, las nuevas peticiones H-1B para trabajadores que están fuera de EE. UU. requieren un pago de USD 100,000 a cargo del empleador. Esto hace que pocas empresas patrocinen H-1B desde el extranjero. Confirma la regla vigente antes de iniciar.",
  },
  {
    q: "¿Me pueden cobrar por un empleo H-2A o H-2B?",
    a: "No. Las reglas del programa H-2 prohíben cobrar al trabajador tarifas de reclutamiento. Si alguien te pide dinero por un puesto H-2, es una señal de alerta.",
  },
  {
    q: "¿Qué es la visa TN?",
    a: "Es una visa de trabajo profesional del tratado T-MEC, disponible solo para ciudadanos de México y Canadá. Los profesionales mexicanos con una oferta en una profesión de la lista pueden aplicar sin lotería.",
  },
  {
    q: "¿Ustedes me consiguen el empleo o el patrocinio?",
    a: "No. GoViaje no consigue empleo, no vende ofertas de trabajo y no presenta peticiones ante USCIS. Cuando tu empleador ya inició la petición, te ayudamos con el DS-160, la revisión documental y la entrevista.",
  },
] as const;

export const metadata: Metadata = {
  title: "Visa de Trabajo para EE. UU. 2026: H-1B, H-2, L-1 y O-1 explicadas",
  description:
    "Cómo funciona de verdad la visa de trabajo para Estados Unidos: petición I-129, lotería H-1B, H-2A/H-2B, L-1 y O-1. Señales de estafa y asesoría en el DS-160 si ya tienes oferta de empleo.",
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: "Visa de Trabajo para Estados Unidos | GoViaje",
    description: "Las rutas reales para trabajar en EE. UU., quién inicia el trámite y cómo evitar estafas. No conseguimos empleo.",
  },
};

export default function VisaTrabajoUsa() {
  const jsonLd = landingJsonLd({
    url: URL,
    name: "Visa de trabajo para Estados Unidos",
    serviceType: "Asesoría en DS-160 y entrevista para visas de trabajo de EE. UU.",
    description:
      "Explicación de las categorías oficiales (H-1B, H-2A, H-2B, L-1, O-1), asesoría en el DS-160, revisión documental y preparación de la entrevista para personas cuyo empleador ya inició la petición. GoViaje no consigue empleo.",
    faqs: FAQS,
    parent: { name: "Visa USA", url: "https://goviaje.uk/visa-usa" },
  });

  return (
    <main className="min-h-screen bg-white pb-20 text-slate-900 sm:pb-0">
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <SiteHeader />

      <Hero
        eyebrow="Visa de trabajo — Estados Unidos"
        title="Visa de trabajo para Estados Unidos"
        subtitle="Primero, la verdad: casi todas las visas de trabajo de EE. UU. empiezan con un empleador que presenta una petición por ti. Te explicamos cada categoría y, si tu empleador ya inició el trámite, te ayudamos con el DS-160, los documentos y la entrevista. No conseguimos empleo."
        ctaLabel="Verifica si tu caso es viable"
        waHref={WA_GENERAL}
        service={SERVICE}
        note="Solo para personas con oferta de empleo · No garantizamos aprobaciones"
        chips={["Fundador con +10 años en asesoría de visas", "Preparación de entrevista", "100% online"]}
        quick={{
          question: "¿Cómo se obtiene una visa de trabajo para EE. UU.?",
          answer:
            "Un empleador de EE. UU. te ofrece el puesto y presenta una petición ante USCIS (formulario I-129). Cuando USCIS la aprueba (aviso I-797), tú llenas el DS-160, pagas la tasa y vas a la entrevista consular. Sin un empleador que te patrocine no hay visa de trabajo.",
          bullets: ["Oferta de un empleador de EE. UU.", "Petición I-129 aprobada", "DS-160 y entrevista"],
        }}
      />

      <DataTable
        eyebrow="Categorías oficiales"
        title="Las visas de trabajo de EE. UU. y quién las inicia"
        intro="Cada categoría tiene requisitos distintos. Lo que todas comparten es que el trámite lo inicia un empleador o patrocinador, no el trabajador."
        head={["Visa", "Para quién", "Qué debe pasar antes"]}
        rows={[
          ["H-1B", "Profesionales en ocupaciones especializadas, con título universitario o equivalente", "El empleador te registra en la lotería anual y, si sales seleccionado, presenta la petición I-129"],
          ["H-2A", "Trabajo agrícola temporal o de temporada", "El empleador obtiene la certificación laboral temporal y presenta la petición"],
          ["H-2B", "Trabajo temporal no agrícola (hotelería, construcción, temporada)", "Certificación laboral del empleador, petición y cupo anual disponible"],
          ["L-1", "Traslados dentro de una misma empresa multinacional", "Haber trabajado al menos 1 año continuo en la empresa fuera de EE. UU. en los últimos 3 años"],
          ["O-1", "Personas con habilidades extraordinarias acreditadas (ciencia, artes, negocios, deporte)", "Un empleador o agente presenta la petición con pruebas de tu trayectoria"],
          ["TN", "Profesionales de México y Canadá (T-MEC)", "Oferta en una profesión de la lista; no disponible para otras nacionalidades"],
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <Steps
        eyebrow="Paso a paso oficial"
        title="Cómo se tramita una visa de trabajo, en orden"
        steps={[
          { title: "Oferta de empleo", text: "Consigues una oferta formal de una empresa de EE. UU. dispuesta a patrocinarte." },
          { title: "Trámite del empleador", text: "Según la categoría, el empleador obtiene la certificación laboral del Departamento de Trabajo y presenta la petición I-129." },
          { title: "Aprobación de USCIS", text: "USCIS aprueba la petición y emite el aviso I-797. Sin ese paso no puedes pedir la visa." },
          { title: "DS-160 y pago", text: "Completas el DS-160, pagas la tasa de USD 205 y agendas la cita en tu país de nacionalidad o residencia." },
          { title: "Entrevista consular", text: "El oficial verifica que el empleo, tu experiencia y tus documentos coincidan con la petición aprobada." },
          { title: "Ingreso a EE. UU.", text: "Con la visa emitida, viajas en las fechas que permite tu petición y comienzas a trabajar con ese empleador." },
        ]}
        footer={
          <>
            <strong className="text-white">Dónde ayudamos:</strong> pasos 4 y 5. Llenado del DS-160, revisión documental y preparación de la entrevista. El empleo, la certificación laboral y la petición los gestiona el empleador.
          </>
        }
      />

      <DataTable
        gray
        eyebrow="Costos oficiales"
        title="¿Cuánto cuesta la visa de trabajo?"
        intro="Estos son los pagos que hace el trabajador. Las tasas de la petición ante USCIS las paga el empleador."
        head={["Concepto", "Monto", "Quién paga"]}
        rows={[
          ["Tasa de visa (H, L, O)", "USD 205", "El solicitante, antes de agendar la cita"],
          ["Visa Integrity Fee", "USD 250", "Puede aplicarse; se cobra solo si la visa es emitida"],
          ["Petición I-129 y tasas de USCIS", "Variable", "El empleador"],
          ["Pago adicional de la H-1B (desde sept. 2025)", "USD 100,000", "El empleador, en nuevas peticiones para trabajadores fuera de EE. UU."],
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <AlertCards
        eyebrow="Antes de pagarle a nadie"
        title="5 señales de que tu oferta de trabajo en EE. UU. puede ser una estafa"
        intro="Las ofertas falsas de empleo con visa son una de las estafas más comunes en Latinoamérica. Revisa esto antes de pagar."
        items={[
          { title: "Te cobran por la oferta o por el reclutamiento", desc: "En el programa H-2 está prohibido cobrar al trabajador tarifas de reclutamiento. Ningún empleo legítimo se compra." },
          { title: "Te prometen una visa garantizada", desc: "La visa la decide el oficial consular. Nadie puede garantizarla, ni siquiera con una petición aprobada." },
          { title: "No hay petición ni número de caso", desc: "Si el supuesto empleador no puede darte el número de recibo de USCIS o el aviso I-797, no hay trámite real." },
          { title: "Piden pagos a cuentas personales", desc: "Transferencias a personas naturales, billeteras digitales o criptomonedas son una alerta clara." },
          { title: "Te dicen que entres como turista", desc: "Entrar con visa B1/B2 para trabajar es ilegal y puede costarte la visa y futuras solicitudes." },
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <SiNo
        gray
        eyebrow="Qué hace GoViaje aquí"
        title="Te ayudamos con tu solicitud cuando ya tienes la oferta"
        siTitle="Lo que sí hacemos"
        si={[
          "Te explicamos qué categoría corresponde a tu oferta.",
          "Te asesoramos en el llenado del DS-160.",
          "Revisamos tu I-797, contrato, títulos y experiencia.",
          "Te preparamos para la entrevista consular.",
        ]}
        noTitle="Lo que no hacemos"
        no={[
          "No conseguimos empleo ni vendemos ofertas de trabajo.",
          "No contactamos empleadores en tu nombre.",
          "No presentamos peticiones ante USCIS.",
          "No garantizamos la aprobación de la visa.",
        ]}
      />

      <Filtro
        tipo="trabajoUsa"
        title="¿Tu caso es viable para una visa de trabajo en EE. UU.?"
        intro="Responde 3 preguntas. Si ya tienes una oferta de empleo, nos envías tus respuestas por WhatsApp y revisamos tu caso."
      />

      <Planes
        title="Elige el servicio para tu visa de trabajo"
        intro="Solo para personas con oferta de empleo. Las tasas oficiales y los trámites del empleador no están incluidos."
        planes={PLANES}
        service={SERVICE}
      />

      <Faq title="Dudas frecuentes sobre la visa de trabajo para EE. UU." faqs={FAQS} />

      <CtaFinal
        title="¿Tu empleador ya inició la petición?"
        text="Revisamos tu caso y te acompañamos con el DS-160, los documentos y la entrevista, para que llegues al consulado con todo en orden."
        ctaLabel="Verifica si tu caso es viable"
        waHref={WA_GENERAL}
        service={SERVICE}
        extra={
          <>
            ¿Todavía no tienes oferta? Revisa la{" "}
            <a href="/visa-estudiante-usa" className="font-semibold text-[#00C896] underline underline-offset-2">
              visa de estudiante F-1
            </a>
            .
          </>
        }
      />

      <GuideCards
        heading="Guías útiles antes de tu entrevista"
        posts={[
          { href: "/blog/como-llenar-ds160-paso-a-paso", title: "Cómo llenar el DS-160 paso a paso (2026)", excerpt: "Errores frecuentes y qué revisar antes de enviarlo." },
          { href: "/blog/como-trabajar-legalmente-en-estados-unidos", title: "Cómo trabajar legalmente en Estados Unidos (2026)", excerpt: "H-1B, H-2, L-1, O-1 y TN: quién inicia el trámite." },
          { href: "/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar", title: "Ofertas de trabajo en EE. UU.: cómo verificarlas (2026)", excerpt: "Número de recibo USCIS, registro H-2 y señales de estafa." },
        ]}
      />

      <SiteFooter />
      <StickyMobileBar filtroHref="#filtro" waHref={WA_GENERAL} service={SERVICE} />
    </main>
  );
}

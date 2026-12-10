import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import GuideCards from "../components/GuideCards";
import { wa, JsonLd, StickyMobileBar, landingJsonLd, type LandingPlan } from "../components/landing/LandingUI";
import {
  Hero,
  Checklist,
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

const SERVICE = "visa-trabajo-canada" as const;
const URL = "https://goviaje.uk/visa-trabajo-canada";
const ACTUALIZADO = "diciembre de 2026";
const WA_GENERAL = wa(WA_MENSAJES.trabajoCanada);

const FUENTES = [
  { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html", label: "canada.ca (permisos de trabajo)" },
  { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud.html", label: "IRCC (protégete del fraude)" },
];

const PLANES: LandingPlan[] = [
  {
    name: "Básico",
    amount: PRECIOS_TRABAJO.basico,
    featured: false,
    items: [
      "Evaluación de tu oferta y de la ruta oficial que te corresponde",
      "Asesoría en el llenado de la solicitud en el portal del IRCC",
      "Checklist documental según tu ruta",
      "Resolución de dudas por WhatsApp hasta presentar",
    ],
    wa: wa("Hola GoViaje, ya tengo una oferta de empleo en Canadá y quiero contratar el servicio Básico para permiso de trabajo."),
    izipayKey: "trabajoBasico",
  },
  {
    name: "Estándar",
    amount: PRECIOS_TRABAJO.estandar,
    badge: "Recomendado",
    featured: true,
    items: [
      "Todo lo del servicio Básico",
      "Revisión documental completa: oferta, LMIA o número de oferta, títulos y experiencia",
      "Verificación de señales de alerta en tu oferta de empleo",
      "Redacción de tu carta de explicación para el oficial",
      "Acompañamiento en la carga al portal y en la cita de biométricos",
      "Soporte continuo hasta la decisión",
    ],
    wa: wa("Hola GoViaje, ya tengo una oferta de empleo en Canadá y quiero contratar el servicio Estándar para permiso de trabajo."),
    izipayKey: "trabajoEstandar",
  },
  {
    name: "Premium",
    amount: PRECIOS_TRABAJO.premium,
    featured: false,
    items: [
      "Todo lo del servicio Estándar",
      "Revisión final del expediente por el asesor principal antes de presentar",
      "Respuesta guiada si el IRCC pide documentos adicionales",
      "Orientación para tu llegada: carta de introducción y control migratorio",
      "Atención prioritaria con el asesor principal",
    ],
    wa: wa("Hola GoViaje, ya tengo una oferta de empleo en Canadá y quiero contratar el servicio Premium para permiso de trabajo."),
    izipayKey: "trabajoPremium",
  },
];

const FAQS = [
  {
    q: "¿Puedo conseguir un permiso de trabajo para Canadá sin oferta de empleo?",
    a: "En la mayoría de casos, no. El permiso más común es el cerrado, ligado a un empleador que obtuvo una LMIA o registró tu oferta en el portal del IRCC. Los permisos abiertos existen, pero solo para casos específicos, como cónyuges de ciertos estudiantes o trabajadores, o graduados en Canadá.",
  },
  {
    q: "¿Qué es la LMIA?",
    a: "La evaluación de impacto en el mercado laboral (LMIA) es un trámite que hace el empleador ante el gobierno canadiense para demostrar que necesita contratar a un extranjero. Su tasa es de CAD 1,000, la paga el empleador y no puede cobrártela a ti.",
  },
  {
    q: "¿Puedo ir con visa de turista y buscar trabajo en Canadá?",
    a: "No es recomendable. Con visa de visitante no puedes trabajar en Canadá, y declarar un viaje de turismo con la intención de trabajar puede considerarse una falsa declaración, con consecuencias para futuras solicitudes.",
  },
  {
    q: "¿Cuánto cuesta el permiso de trabajo?",
    a: "La tasa oficial es de CAD 155, más CAD 85 de biométricos si no los tienes vigentes. Si es un permiso abierto, se suma la tasa de titular de permiso abierto de CAD 100.",
  },
  {
    q: "¿Mi pareja puede trabajar si yo trabajo o estudio en Canadá?",
    a: "Depende de tu permiso. Los cónyuges de ciertos trabajadores calificados y de estudiantes de maestría, doctorado o algunos programas profesionales pueden pedir un permiso de trabajo abierto. Desde 2024 estas reglas son más restrictivas.",
  },
  {
    q: "¿Hay tratados que faciliten trabajar en Canadá?",
    a: "Sí. Algunos tratados de libre comercio, como el TLC Canadá-Perú o el CPTPP, permiten a ciertos profesionales trabajar sin LMIA. Siempre necesitas una oferta de empleo que encaje en la categoría del tratado.",
  },
  {
    q: "¿Cuánto demora?",
    a: "Depende de la ruta. Si el empleador necesita LMIA, ese trámite puede tomar semanas o meses antes de que tú puedas aplicar. Después, el IRCC publica tiempos de procesamiento por país en su sitio oficial.",
  },
  {
    q: "¿Ustedes me consiguen el empleo?",
    a: "No. GoViaje no consigue empleo, no vende ofertas de trabajo y no tramita la LMIA. Cuando ya tienes la oferta, te ayudamos con la solicitud ante el IRCC y la revisión documental.",
  },
] as const;

export const metadata: Metadata = {
  title: "Permiso de Trabajo para Canadá 2026: LMIA, oferta de empleo y requisitos",
  description:
    "Cómo funciona el permiso de trabajo de Canadá: oferta de empleo, LMIA, permisos exentos, tasas oficiales y señales de estafa. Asesoría en la solicitud ante el IRCC si ya tienes oferta.",
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: "Permiso de Trabajo para Canadá | GoViaje",
    description: "Las rutas reales para trabajar en Canadá, quién inicia el trámite y cómo evitar estafas. No conseguimos empleo.",
  },
};

export default function VisaTrabajoCanada() {
  const jsonLd = landingJsonLd({
    url: URL,
    name: "Permiso de trabajo para Canadá",
    serviceType: "Asesoría en la solicitud de permiso de trabajo de Canadá",
    description:
      "Explicación de las rutas oficiales (LMIA, exentos de LMIA, permisos abiertos), asesoría en la solicitud ante el IRCC y revisión documental para personas que ya consiguieron una oferta de empleo. GoViaje no consigue empleo.",
    faqs: FAQS,
    parent: { name: "Visa Canadá", url: "https://goviaje.uk/visa-canada" },
  });

  return (
    <main className="min-h-screen bg-white pb-20 text-slate-900 sm:pb-0">
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <SiteHeader />

      <Hero
        eyebrow="Permiso de trabajo — Canadá"
        title="Permiso de trabajo para Canadá"
        subtitle="Primero, la verdad: casi todos los permisos de trabajo de Canadá empiezan con un empleador canadiense que te contrata. Te explicamos cada ruta y, si ya tienes tu oferta, te ayudamos con la solicitud ante el IRCC y la revisión documental. No conseguimos empleo."
        ctaLabel="Verifica si tu caso es viable"
        waHref={WA_GENERAL}
        service={SERVICE}
        note="Solo para personas con oferta de empleo · No garantizamos aprobaciones"
        chips={["Fundador con +10 años en asesoría de visas", "Sin entrevista: todo es expediente", "100% online"]}
        quick={{
          question: "¿Cómo se obtiene un permiso de trabajo para Canadá?",
          answer:
            "En la mayoría de casos, un empleador canadiense te ofrece el puesto y obtiene una LMIA o, si el puesto está exento, registra la oferta en el portal del IRCC. Con ese documento, tú presentas en línea la solicitud de permiso de trabajo ante el IRCC.",
          bullets: ["Oferta de un empleador canadiense", "LMIA o número de oferta", "Solicitud en línea ante el IRCC"],
        }}
      />

      <DataTable
        eyebrow="Rutas oficiales"
        title="Las rutas reales para trabajar en Canadá"
        intro="Cada ruta tiene un responsable distinto. Lo importante es saber quién inicia el trámite y qué debes tener tú antes de aplicar."
        head={["Ruta", "Quién inicia", "Qué debes tener tú"]}
        rows={[
          ["Permiso cerrado con LMIA", "El empleador solicita la LMIA al gobierno y paga CAD 1,000", "Oferta de empleo, LMIA aprobada y requisitos del puesto"],
          ["Permiso cerrado sin LMIA", "El empleador registra la oferta en el portal del IRCC y paga CAD 230", "Oferta que encaje en una categoría exenta (por ejemplo, profesionales bajo tratados o traslados dentro de una empresa)"],
          ["Permiso abierto para cónyuges", "Depende del permiso de estudio o trabajo de tu pareja", "Relación acreditada y que tu pareja califique"],
          ["Permiso de posgraduación (PGWP)", "Lo pides tú al terminar estudios elegibles en Canadá", "Haber estudiado un programa elegible en una institución designada"],
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <Checklist
        gray
        eyebrow="Requisitos"
        title="Requisitos del permiso de trabajo en 2026"
        intro="Lo que normalmente se sube al portal del IRCC en un permiso cerrado. Según el puesto y tu país pueden pedirte examen médico o certificados adicionales."
        items={[
          { title: "Oferta de empleo", desc: "Contrato u oferta formal de un empleador canadiense, con puesto, salario y condiciones." },
          { title: "LMIA o número de oferta", desc: "Copia de la LMIA aprobada o el número de oferta que el empleador generó en el portal del IRCC." },
          { title: "Prueba de que calificas", desc: "Títulos, certificados y cartas laborales que demuestren la experiencia que pide el puesto." },
          { title: "Pasaporte vigente", desc: "El permiso no puede durar más que tu pasaporte." },
          { title: "Biométricos", desc: "Huellas y foto en el centro autorizado (VFS en Lima). Son válidos por 10 años." },
          { title: "Examen médico si corresponde", desc: "Obligatorio para ciertos trabajos (salud, cuidado de niños, agricultura en algunos casos)." },
          { title: "Antecedentes penales", desc: "Pueden pedírtelos según tu país de residencia y el tipo de permiso." },
          { title: "Carta de explicación", desc: "Explica el puesto, tu experiencia y tu situación, y que cumplirás las condiciones del permiso." },
        ]}
      />

      <Steps
        eyebrow="Paso a paso oficial"
        title="Cómo se tramita el permiso de trabajo, en orden"
        steps={[
          { title: "Oferta de empleo", text: "Consigues una oferta formal de un empleador canadiense dispuesto a contratarte." },
          { title: "LMIA o registro de la oferta", text: "El empleador obtiene la LMIA o, si el puesto está exento, registra la oferta en el portal del IRCC." },
          { title: "Solicitud en línea", text: "Creas tu cuenta en el IRCC, completas los formularios, subes tus documentos y pagas las tasas." },
          { title: "Biométricos y examen médico", text: "Registras huellas y foto y, si corresponde, haces el examen médico con un médico autorizado." },
          { title: "Decisión", text: "Si se aprueba, recibes la carta de introducción y, si la necesitas, la visa de visitante." },
          { title: "Llegada a Canadá", text: "El permiso de trabajo se emite en el control migratorio al ingresar al país." },
        ]}
        footer={
          <>
            <strong className="text-white">Dónde ayudamos:</strong> pasos 3 a 5. Llenado de la solicitud, revisión documental y carta de explicación. El empleo y la LMIA los gestiona el empleador.
          </>
        }
      />

      <DataTable
        gray
        eyebrow="Costos oficiales"
        title="¿Cuánto cuesta el permiso de trabajo?"
        intro="Estos pagos van directamente al Gobierno de Canadá. Las tasas del empleador no pueden trasladarse al trabajador."
        head={["Concepto", "Monto", "Quién paga"]}
        rows={[
          ["Tasa de permiso de trabajo", "CAD 155", "El solicitante"],
          ["Biométricos", "CAD 85", "El solicitante, si no tiene biométricos vigentes"],
          ["Tasa de titular de permiso abierto", "CAD 100", "Solo en permisos abiertos"],
          ["LMIA", "CAD 1,000", "El empleador (no puede cobrártela)"],
          ["Tasa de cumplimiento del empleador (sin LMIA)", "CAD 230", "El empleador"],
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <AlertCards
        eyebrow="Antes de pagarle a nadie"
        title="5 señales de que tu oferta de trabajo en Canadá puede ser una estafa"
        intro="El Gobierno de Canadá advierte sobre ofertas de empleo y visas falsas que piden pagos por adelantado. Si ves alguna de estas señales, detente."
        items={[
          { title: "Te cobran por la oferta o por la LMIA", desc: "Un empleador legítimo no te vende el puesto, y la ley le prohíbe cobrarte la LMIA." },
          { title: "Te prometen un permiso garantizado", desc: "La decisión es del IRCC. Nadie puede garantizarla." },
          { title: "No hay LMIA ni número de oferta", desc: "Si el supuesto empleador no puede darte el número de LMIA o de oferta del portal, no hay trámite real." },
          { title: "Piden pagos a cuentas personales", desc: "Transferencias a personas naturales, billeteras digitales o criptomonedas son una alerta clara." },
          { title: "Te dicen que entres como turista", desc: "Trabajar con visa de visitante es ilegal en Canadá y puede impedirte volver." },
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <SiNo
        gray
        eyebrow="Qué hace GoViaje aquí"
        title="Te ayudamos con tu solicitud cuando ya tienes la oferta"
        siTitle="Lo que sí hacemos"
        si={[
          "Te explicamos qué ruta corresponde a tu oferta.",
          "Te asesoramos en el llenado de la solicitud ante el IRCC.",
          "Revisamos tu oferta, LMIA o número de oferta, títulos y experiencia.",
          "Redactamos contigo tu carta de explicación.",
        ]}
        noTitle="Lo que no hacemos"
        no={[
          "No conseguimos empleo ni vendemos ofertas de trabajo.",
          "No contactamos empleadores en tu nombre.",
          "No tramitamos la LMIA ni el registro de la oferta.",
          "No garantizamos la aprobación del permiso.",
        ]}
      />

      <Filtro
        tipo="trabajoCanada"
        title="¿Tu caso es viable para un permiso de trabajo en Canadá?"
        intro="Responde 3 preguntas. Si ya tienes una oferta de empleo, nos envías tus respuestas por WhatsApp y revisamos tu caso."
      />

      <Planes
        title="Elige el servicio para tu permiso de trabajo"
        intro="Solo para personas con oferta de empleo. Las tasas oficiales y los trámites del empleador no están incluidos."
        planes={PLANES}
        service={SERVICE}
      />

      <Faq title="Dudas frecuentes sobre el permiso de trabajo de Canadá" faqs={FAQS} />

      <CtaFinal
        title="¿Ya tienes tu oferta de empleo en Canadá?"
        text="Revisamos qué ruta te corresponde y te acompañamos con la solicitud y los documentos, para que presentes un expediente completo y coherente."
        ctaLabel="Verifica si tu caso es viable"
        waHref={WA_GENERAL}
        service={SERVICE}
        extra={
          <>
            ¿Todavía no tienes oferta? Revisa el{" "}
            <a href="/visa-estudiante-canada" className="font-semibold text-[#00C896] underline underline-offset-2">
              permiso de estudio
            </a>
            .
          </>
        }
      />

      <GuideCards
        heading="Guías útiles antes de aplicar"
        posts={[
          { href: "/blog/cuanto-cuesta-demora-visa-canada", title: "Visa Canadá: costo y tiempo de espera (2026)", excerpt: "Tasas del IRCC, biométricos y tiempos de procesamiento." },
          { href: "/blog/visa-canadiense-rechazada-que-hacer", title: "Visa canadiense rechazada: qué hacer (2026)", excerpt: "Cómo leer las notas del oficial y cuándo volver a aplicar." },
          { href: "/blog/cuanto-dinero-necesito-visa-canadiense", title: "¿Cuánto dinero necesito para la visa canadiense? (2026)", excerpt: "Cómo evalúa el IRCC la solvencia económica." },
        ]}
      />

      <SiteFooter />
      <StickyMobileBar filtroHref="#filtro" waHref={WA_GENERAL} service={SERVICE} />
    </main>
  );
}

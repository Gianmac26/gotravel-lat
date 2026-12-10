import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import GuideCards from "../components/GuideCards";
import { wa, JsonLd, StickyMobileBar, landingJsonLd, type LandingPlan } from "../components/landing/LandingUI";
import {
  Hero,
  Checklist,
  NumberedCards,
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
import { PRECIOS_ESTUDIANTE } from "../lib/precios-estudio-trabajo";

const SERVICE = "visa-estudiante-canada" as const;
const URL = "https://goviaje.uk/visa-estudiante-canada";
const ACTUALIZADO = "diciembre de 2026";
const WA_GENERAL = wa(WA_MENSAJES.estudianteCanada);

const FUENTES = [
  { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html", label: "canada.ca (permiso de estudio)" },
  { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html", label: "fondos requeridos (IRCC)" },
  { href: "https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/2026-provincial-territorial-allocations-under-international-student-cap.html", label: "tope de estudiantes 2026 (IRCC)" },
];

const PLANES: LandingPlan[] = [
  {
    name: "Básico",
    amount: PRECIOS_ESTUDIANTE.basico,
    featured: false,
    items: [
      "Evaluación de tu perfil y de tu plan de estudios",
      "Asesoría en el llenado de la solicitud en el portal del IRCC",
      "Checklist documental según tu programa y provincia",
      "Resolución de dudas por WhatsApp hasta presentar",
    ],
    wa: wa("Hola GoViaje, quiero contratar el servicio Básico para permiso de estudio (Canadá)."),
    izipayKey: "estudianteBasico",
  },
  {
    name: "Estándar",
    amount: PRECIOS_ESTUDIANTE.estandar,
    badge: "Recomendado",
    featured: true,
    items: [
      "Todo lo del servicio Básico",
      "Orientación para elegir institución designada (DLI) y postular",
      "Revisión documental completa: carta de aceptación, PAL, fondos y vínculos",
      "Redacción de tu carta de explicación (plan de estudios) para el oficial",
      "Acompañamiento en la carga al portal y en la cita de biométricos",
      "Soporte continuo hasta la decisión",
    ],
    wa: wa("Hola GoViaje, quiero contratar el servicio Estándar para permiso de estudio (Canadá)."),
    izipayKey: "estudianteEstandar",
  },
  {
    name: "Premium",
    amount: PRECIOS_ESTUDIANTE.premium,
    featured: false,
    items: [
      "Todo lo del servicio Estándar",
      "Plan de fondos: cómo presentar el historial y el origen del dinero",
      "Respuesta guiada si el IRCC pide documentos adicionales",
      "Orientación para tu llegada: carta de introducción y control migratorio",
      "Atención prioritaria con el asesor principal",
    ],
    wa: wa("Hola GoViaje, quiero contratar el servicio Premium para permiso de estudio (Canadá)."),
    izipayKey: "estudiantePremium",
  },
];

const FAQS = [
  {
    q: "¿Necesito permiso de estudio para un curso corto en Canadá?",
    a: "No, si el curso dura 6 meses o menos. En ese caso puedes estudiar como visitante, aunque como peruano igual necesitas la visa de visitante (TRV). Para programas de más de 6 meses necesitas permiso de estudio.",
  },
  {
    q: "¿Cuánto dinero necesito para estudiar en Canadá?",
    a: "Desde el 1 de septiembre de 2026, el IRCC pide demostrar CAD 23,448 para manutención de una persona que estudiará fuera de Quebec, y montos mayores según el tamaño de la familia (por ejemplo, CAD 29,192 para 2 personas y CAD 43,572 para 4). A eso se suma la matrícula del primer año y el transporte. Quebec tiene su propio monto (CAD 24,617 para una persona).",
  },
  {
    q: "¿Qué es la carta de atestación provincial (PAL/TAL)?",
    a: "Es una carta que emite la provincia o territorio y confirma que tu cupo entra dentro del tope de estudiantes internacionales. La mayoría de solicitantes la necesita. Desde el 1 de enero de 2026 están exentos, entre otros, los estudiantes de maestría y doctorado en instituciones públicas designadas.",
  },
  {
    q: "¿Cuánto cuesta el permiso de estudio?",
    a: "La tasa oficial es de CAD 150, más CAD 85 de biométricos si no los tienes vigentes. Esos pagos van al Gobierno de Canadá y no incluyen la matrícula ni nuestros honorarios.",
  },
  {
    q: "¿Puedo trabajar mientras estudio en Canadá?",
    a: "Si tu permiso lo autoriza, puedes trabajar fuera del campus hasta 24 horas por semana durante el periodo de clases y a tiempo completo en las vacaciones programadas. Estudiar no debe plantearse como una forma de ir a trabajar.",
  },
  {
    q: "¿Mi pareja puede trabajar si yo estudio en Canadá?",
    a: "Desde 2024, el permiso de trabajo abierto para cónyuges se limita principalmente a estudiantes de maestría, doctorado y ciertos programas profesionales. Si estudias un college o pregrado, en general tu pareja no califica.",
  },
  {
    q: "¿Hay entrevista para el permiso de estudio?",
    a: "Generalmente no. El oficial del IRCC decide con base en tu expediente en línea, por eso la carta de explicación y la prueba de fondos son tan importantes.",
  },
  {
    q: "¿Ustedes me consiguen la admisión?",
    a: "No. La carta de aceptación la gestiona el estudiante directamente con la institución. Te orientamos para postular y te ayudamos con la solicitud y la revisión documental. No garantizamos la aprobación.",
  },
] as const;

export const metadata: Metadata = {
  title: "Permiso de Estudio para Canadá desde Perú: requisitos 2026",
  description:
    "Requisitos del permiso de estudio de Canadá en 2026: carta de aceptación (DLI), PAL, fondos (CAD 23,448), biométricos y carta de explicación. Asesoría en el formulario y revisión documental, 100% online.",
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: "Permiso de Estudio para Canadá | GoViaje",
    description: "Carta de aceptación, PAL, fondos y solicitud ante el IRCC, con los cambios de 2026. No conseguimos admisiones ni garantizamos aprobaciones.",
  },
};

export default function VisaEstudianteCanada() {
  const jsonLd = landingJsonLd({
    url: URL,
    name: "Permiso de estudio para Canadá",
    serviceType: "Asesoría para permiso de estudio de Canadá",
    description:
      "Orientación para postular a una institución designada (DLI), asesoría en la solicitud ante el IRCC, revisión documental y carta de explicación. La admisión la gestiona el estudiante.",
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
        eyebrow="Permiso de estudio — Canadá"
        title="Permiso de estudio para Canadá"
        subtitle="En Canadá no hay entrevista: el oficial del IRCC decide solo con tu expediente. Te orientamos para postular a una institución y preparamos contigo la solicitud, los fondos y tu carta de explicación. Asesoría dirigida por nuestro fundador, con más de 10 años preparando solicitudes de visa."
        ctaLabel="Evalúa si tu perfil está listo"
        waHref={WA_GENERAL}
        service={SERVICE}
        note="No conseguimos admisiones · No garantizamos aprobaciones"
        chips={["Fundador con +10 años en asesoría de visas", "Sin entrevista: todo es expediente", "100% online"]}
        quick={{
          question: "¿Qué necesito para el permiso de estudio de Canadá?",
          answer:
            "Una carta de aceptación de una institución designada (DLI), en la mayoría de casos una carta de atestación provincial (PAL/TAL), fondos para matrícula, manutención y transporte, y una solicitud coherente que convenza al oficial del IRCC de que tu plan de estudios es real y que saldrás de Canadá al terminar.",
          bullets: ["Carta de aceptación de una DLI", "PAL/TAL de la provincia", "Fondos con historial"],
        }}
      />

      <Checklist
        gray
        eyebrow="Requisitos"
        title="Requisitos del permiso de estudio en 2026"
        intro="Lo que normalmente se sube al portal del IRCC. Según tu caso pueden pedirte exámenes médicos o certificados adicionales."
        items={[
          { title: "Carta de aceptación (LOA)", desc: "Emitida por una institución de la lista oficial de instituciones designadas (DLI)." },
          { title: "Carta de atestación provincial (PAL/TAL)", desc: "La mayoría la necesita. Desde enero de 2026 están exentos los posgrados (maestría y doctorado) en DLI públicas." },
          { title: "Prueba de fondos", desc: "Matrícula del primer año + CAD 23,448 de manutención (fuera de Quebec) + transporte, con historial y origen claro." },
          { title: "Carta de explicación", desc: "Tu plan de estudios: por qué ese programa, cómo encaja con tu carrera y qué harás al volver." },
          { title: "Pasaporte vigente", desc: "El permiso no puede durar más que tu pasaporte." },
          { title: "Biométricos", desc: "Huellas y foto en el centro autorizado (VFS en Lima). Son válidos por 10 años." },
          { title: "Historial académico y de idioma", desc: "Títulos, notas y examen de inglés o francés si la institución lo pidió." },
          { title: "CAQ si estudias en Quebec", desc: "Quebec exige además su propio certificado de aceptación (CAQ) antes de aplicar." },
        ]}
      />

      <Steps
        eyebrow="Paso a paso oficial"
        title="Cómo se tramita el permiso de estudio, en orden"
        steps={[
          { title: "Elige DLI y programa", text: "Verifica que la institución esté en la lista oficial de DLI y que el programa tenga sentido con tu perfil." },
          { title: "Carta de aceptación y PAL", text: "La institución emite tu LOA y, si corresponde, gestiona tu carta de atestación provincial." },
          { title: "Reúne tus fondos", text: "Prepara extractos con historial, cartas de patrocinio o préstamos que cubran matrícula, manutención y transporte." },
          { title: "Solicitud en línea", text: "Creas tu cuenta en el IRCC, completas los formularios, subes documentos y pagas las tasas." },
          { title: "Biométricos", text: "Recibes la carta de instrucciones y registras huellas y foto en el centro autorizado." },
          { title: "Decisión y llegada", text: "Si se aprueba, recibes la carta de introducción y la visa. El permiso se emite al llegar a Canadá." },
        ]}
        footer={
          <>
            <strong className="text-white">Dónde ayudamos:</strong> orientación para postular, llenado de la solicitud, revisión de fondos y carta de explicación. La admisión, la PAL y la decisión no dependen de nosotros.
          </>
        }
      />

      <DataTable
        eyebrow="Costos y fondos oficiales"
        title="¿Cuánto cuesta y cuánto dinero debo demostrar?"
        intro="Las tasas van directamente al Gobierno de Canadá. Los montos de manutención son los mínimos que fija el IRCC; la matrícula y el transporte se suman aparte."
        head={["Concepto", "Monto", "Detalle"]}
        rows={[
          ["Tasa de permiso de estudio", "CAD 150", "Por solicitante, al presentar la solicitud"],
          ["Biométricos", "CAD 85", "Si no tienes biométricos vigentes"],
          ["Manutención: 1 persona", "CAD 23,448", "Fuera de Quebec, solicitudes desde el 1 de septiembre de 2026"],
          ["Manutención: 2 personas", "CAD 29,192", "Fuera de Quebec; el monto sube con cada familiar (4 personas: CAD 43,572)"],
          ["Manutención en Quebec: 1 persona", "CAD 24,617", "Monto fijado por Quebec"],
          ["Matrícula y transporte", "Según tu programa", "Debes demostrar la matrícula del primer año y el pasaje"],
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <AlertCards
        gray
        eyebrow="Cambios 2024-2026"
        title="Lo que cambió para estudiar en Canadá"
        intro="Canadá viene ajustando su programa de estudiantes internacionales desde 2024. Esto afecta tu estrategia."
        items={[
          { title: "Tope de permisos de estudio", desc: "Canadá limita cuántos permisos emite cada año y los reparte por provincia mediante la PAL/TAL. Los cupos son más competitivos que antes." },
          { title: "Posgrados exentos de la PAL", desc: "Desde el 1 de enero de 2026, los estudiantes de maestría y doctorado en instituciones públicas designadas ya no necesitan carta provincial." },
          { title: "Más fondos exigidos", desc: "El monto mínimo de manutención subió a CAD 23,448 para solicitudes desde el 1 de septiembre de 2026, sin contar matrícula ni transporte." },
          { title: "Menos permisos para cónyuges", desc: "Desde 2024 el permiso de trabajo abierto para cónyuges se limita principalmente a maestría, doctorado y ciertos programas profesionales." },
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <NumberedCards
        cols={4}
        eyebrow="Errores frecuentes"
        title="Los 4 errores que más rechazos causan"
        intro="Como no hay entrevista, cualquier vacío en el expediente pesa más."
        items={[
          { title: "Plan de estudio genérico", desc: "Una carta de explicación que podría servir para cualquier programa no convence al oficial." },
          { title: "Fondos depositados de golpe", desc: "Un saldo alto sin historial ni origen claro genera más dudas que confianza." },
          { title: "Programa sin relación con tu perfil", desc: "Estudiar algo que no conecta con tu carrera o tu trabajo hace pensar que el objetivo es otro." },
          { title: "No explicar por qué vuelves", desc: "El oficial necesita ver qué te espera al terminar: empleo, familia, negocio o un plan concreto en tu país." },
        ]}
      />

      <SiNo
        gray
        eyebrow="Qué hace GoViaje aquí"
        title="Te acompañamos en la solicitud, no en la admisión"
        siTitle="Lo que sí hacemos"
        si={[
          "Te orientamos para elegir una institución designada y postular.",
          "Te asesoramos en el llenado de la solicitud en el portal del IRCC.",
          "Revisamos tus fondos, tu carta de aceptación y tus vínculos.",
          "Redactamos contigo tu carta de explicación.",
        ]}
        noTitle="Lo que no hacemos"
        no={[
          "No conseguimos la carta de aceptación ni la PAL.",
          "No contactamos instituciones en tu nombre.",
          "No garantizamos la aprobación del permiso.",
          "No ofrecemos atajos para quedarte a trabajar.",
        ]}
      />

      <Filtro
        tipo="estudianteCanada"
        title="¿Tu perfil está listo para el permiso de estudio?"
        intro="Responde 3 preguntas. Si tu caso puede avanzar, nos envías tus respuestas por WhatsApp y te decimos qué servicio encaja contigo."
      />

      <Planes
        title="Elige el servicio para tu permiso de estudio"
        intro="La admisión, la PAL y las tasas oficiales no están incluidas."
        planes={PLANES}
        service={SERVICE}
      />

      <Faq title="Dudas frecuentes sobre el permiso de estudio de Canadá" faqs={FAQS} />

      <CtaFinal
        title="¿Ya tienes tu carta de aceptación o estás postulando?"
        text="Revisamos tu perfil antes de que pagues la matrícula y preparamos contigo un expediente coherente para el IRCC."
        ctaLabel="Evalúa si tu perfil está listo"
        waHref={WA_GENERAL}
        service={SERVICE}
        extra={
          <>
            ¿Ya tienes una oferta de empleo en Canadá? Revisa el{" "}
            <a href="/visa-trabajo-canada" className="font-semibold text-[#00C896] underline underline-offset-2">
              permiso de trabajo
            </a>
            . ¿Solo vas de visita? Revisa la{" "}
            <a href="/visa-canada" className="font-semibold text-[#00C896] underline underline-offset-2">
              visa de turismo
            </a>
            .
          </>
        }
      />

      <GuideCards
        heading="Guías útiles antes de aplicar"
        posts={[
          { href: "/blog/cuanto-dinero-necesito-estudiar-en-canada", title: "¿Cuánto dinero necesito para estudiar en Canadá? (2026)", excerpt: "Matrícula + CAD 23,448 + transporte, y cómo probarlo." },
          { href: "/blog/carta-explicacion-permiso-estudio-canada", title: "Carta de explicación para el permiso de estudio (2026)", excerpt: "Estructura, errores y motivos de rechazo del IRCC." },
          { href: "/blog/cuanto-cuesta-demora-visa-canada", title: "Visa Canadá: costo y tiempo de espera (2026)", excerpt: "Tasas del IRCC, biométricos y tiempos de procesamiento." },
        ]}
      />

      <SiteFooter />
      <StickyMobileBar filtroHref="#filtro" waHref={WA_GENERAL} service={SERVICE} />
    </main>
  );
}

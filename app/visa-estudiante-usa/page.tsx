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

const SERVICE = "visa-estudiante-usa" as const;
const URL = "https://goviaje.uk/visa-estudiante-usa";
const ACTUALIZADO = "diciembre de 2026";
const WA_GENERAL = wa(WA_MENSAJES.estudianteUsa);

const FUENTES = [
  { href: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html", label: "travel.state.gov (visa de estudiante)" },
  { href: "https://www.fmjfee.com/", label: "fmjfee.com (tarifa SEVIS I-901)" },
  { href: "https://studyinthestates.dhs.gov/", label: "Study in the States (DHS)" },
];

const PLANES: LandingPlan[] = [
  {
    name: "Básico",
    amount: PRECIOS_ESTUDIANTE.basico,
    featured: false,
    items: [
      "Evaluación de tu perfil y de tu plan de estudios",
      "Asesoría en el llenado del DS-160",
      "Checklist documental para la entrevista F-1",
      "Resolución de dudas por WhatsApp hasta tu cita",
    ],
    wa: wa("Hola GoViaje, quiero contratar el servicio Básico para visa de estudiante F-1 (EE. UU.)."),
    izipayKey: "estudianteBasico",
  },
  {
    name: "Estándar",
    amount: PRECIOS_ESTUDIANTE.estandar,
    badge: "Recomendado",
    featured: true,
    items: [
      "Todo lo del servicio Básico",
      "Orientación para elegir escuela certificada y postular",
      "Revisión documental completa: I-20, fondos, patrocinio y vínculos",
      "Acompañamiento en el pago SEVIS, el pago de la visa y la cita",
      "Guía de preguntas frecuentes de la entrevista F-1",
      "Soporte continuo hasta la entrevista",
    ],
    wa: wa("Hola GoViaje, quiero contratar el servicio Estándar para visa de estudiante F-1 (EE. UU.)."),
    izipayKey: "estudianteEstandar",
  },
  {
    name: "Premium",
    amount: PRECIOS_ESTUDIANTE.premium,
    featured: false,
    items: [
      "Todo lo del servicio Estándar",
      "Simulacro de entrevista consular F-1 con preguntas reales",
      "Revisión de coherencia de tu perfil público y redes sociales",
      "Orientación si te entregan el formulario 221(g)",
      "Atención prioritaria con el asesor principal",
    ],
    wa: wa("Hola GoViaje, quiero contratar el servicio Premium para visa de estudiante F-1 (EE. UU.)."),
    izipayKey: "estudiantePremium",
  },
];

const FAQS = [
  {
    q: "¿Cuál es la diferencia entre la visa F-1, M-1 y J-1?",
    a: "La F-1 es para estudios académicos (universidad, college, posgrado o inglés intensivo). La M-1 es para programas técnicos o vocacionales. La J-1 es para programas de intercambio aprobados por el Departamento de Estado, como au pair, prácticas o investigación. La escuela o el programa te indica cuál corresponde.",
  },
  {
    q: "¿Puedo estudiar inglés en EE. UU. con visa de turista?",
    a: "Solo cursos recreativos breves que no otorgan créditos. Si el curso de inglés es de más de 18 horas por semana, necesitas visa F-1.",
  },
  {
    q: "¿Cuánto dinero debo demostrar para la visa F-1?",
    a: "No hay un monto único: debes poder cubrir el costo estimado que figura en tu I-20 (matrícula, manutención y otros gastos) al menos para el primer año, con fondos propios, de un patrocinador, de una beca o de un préstamo. Lo importante es que el origen sea claro.",
  },
  {
    q: "¿Cuánto cuesta tramitar la visa F-1?",
    a: "Las tasas oficiales son USD 350 de la tarifa SEVIS I-901 y USD 185 de la solicitud de visa. Además, puede aplicarse la Visa Integrity Fee de USD 250, que se cobra solo si la visa es emitida. Confirma los montos vigentes antes de pagar.",
  },
  {
    q: "¿Con cuánta anticipación puedo solicitar la visa?",
    a: "La visa F-1 puede emitirse hasta 365 días antes del inicio de tu programa, pero solo puedes entrar a EE. UU. hasta 30 días antes de la fecha de inicio que figura en tu I-20.",
  },
  {
    q: "¿Puedo trabajar con visa F-1?",
    a: "Con límites. Durante el periodo de clases puedes trabajar dentro del campus hasta 20 horas semanales. El trabajo fuera del campus solo se permite mediante autorizaciones específicas como CPT u OPT, ligadas a tu carrera.",
  },
  {
    q: "¿Mi pareja puede acompañarme?",
    a: "Sí, con visa F-2 como dependiente. El titular de una F-2 no puede trabajar en EE. UU., y debes demostrar fondos también para tus dependientes.",
  },
  {
    q: "¿Ustedes me consiguen la admisión?",
    a: "No. La admisión y el I-20 los gestiona el estudiante directamente con la escuela. Te orientamos para postular y te ayudamos con el DS-160, los documentos y la preparación de la entrevista. No garantizamos la aprobación.",
  },
] as const;

export const metadata: Metadata = {
  title: "Visa de Estudiante F-1 para EE. UU. desde Perú: requisitos 2026",
  description:
    "Requisitos de la visa F-1 en 2026: I-20, pago SEVIS, DS-160, entrevista y fondos. Te ayudamos con el formulario, la revisión documental y la preparación de la entrevista. 100% online.",
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: "Visa de Estudiante F-1 para Estados Unidos | GoViaje",
    description: "I-20, SEVIS, DS-160 y entrevista explicados paso a paso, con los cambios de 2025-2026. No conseguimos admisiones ni garantizamos aprobaciones.",
  },
};

export default function VisaEstudianteUsa() {
  const jsonLd = landingJsonLd({
    url: URL,
    name: "Visa de estudiante F-1 para Estados Unidos",
    serviceType: "Asesoría para visa de estudiante F-1",
    description:
      "Orientación para postular a una escuela certificada por SEVP, asesoría en el DS-160, revisión documental y preparación de la entrevista consular F-1. La admisión la gestiona el estudiante.",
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
        eyebrow="Visa de estudiante — Estados Unidos (F-1)"
        title="Visa de estudiante F-1 para Estados Unidos"
        subtitle="Llega a la entrevista con un expediente coherente: por qué ese programa, cómo lo pagas y qué haces al volver. Te orientamos para postular y te ayudamos con el DS-160, el pago SEVIS y la preparación de la entrevista. Asesoría dirigida por nuestro fundador, con más de 10 años preparando solicitudes de visa."
        ctaLabel="Evalúa si tu perfil está listo"
        waHref={WA_GENERAL}
        service={SERVICE}
        note="No conseguimos admisiones · No garantizamos aprobaciones"
        chips={["Fundador con +10 años en asesoría de visas", "Preparación de entrevista", "100% online"]}
        quick={{
          question: "¿Qué necesito para la visa F-1?",
          answer:
            "Un formulario I-20 de una escuela certificada por SEVP, el pago de la tarifa SEVIS I-901, el DS-160, el pago de la tasa de visa y una entrevista consular en la que demuestres un propósito académico real, fondos para cubrir lo que indica tu I-20 y vínculos con tu país.",
          bullets: ["I-20 de una escuela certificada", "Pago SEVIS + DS-160", "Entrevista consular"],
        }}
      />

      <NumberedCards
        eyebrow="Tipos de visa"
        title="F-1, M-1 o J-1: ¿cuál te corresponde?"
        intro="El tipo de visa depende del programa, no de tu preferencia. Tu escuela o patrocinador te emite el documento que define la categoría."
        items={[
          { tag: "F-1", title: "Estudios académicos", desc: "Universidad, community college, posgrado o inglés intensivo de más de 18 horas semanales. Documento base: I-20." },
          { tag: "M-1", title: "Programas técnicos o vocacionales", desc: "Formación práctica no académica, como aviación, cocina o mecánica. También usa I-20, con reglas de trabajo más estrictas." },
          { tag: "J-1", title: "Intercambio", desc: "Programas patrocinados aprobados por el Departamento de Estado: au pair, prácticas, investigación o profesores visitantes. Documento base: DS-2019." },
        ]}
      />

      <Checklist
        gray
        eyebrow="Requisitos"
        title="Requisitos de la visa F-1 en 2026"
        intro="Esto es lo que normalmente se presenta o se lleva a la entrevista. Tu caso puede requerir documentos adicionales."
        items={[
          { title: "Pasaporte vigente", desc: "Válido por al menos 6 meses más allá de tu estadía prevista." },
          { title: "Formulario I-20 firmado", desc: "Emitido por una escuela certificada por SEVP, con tu programa, fechas y costo estimado." },
          { title: "Comprobante de pago SEVIS I-901", desc: "Se paga en fmjfee.com antes de la entrevista." },
          { title: "Confirmación del DS-160", desc: "El formulario en línea debe coincidir con tu I-20, tus documentos y lo que dirás en la entrevista." },
          { title: "Pago de la tasa de visa y cita", desc: "Recibo del pago y cita programada en tu país de nacionalidad o residencia." },
          { title: "Prueba de fondos", desc: "Extractos bancarios con historial, carta de patrocinio, beca o préstamo que cubran lo que indica el I-20." },
          { title: "Historial académico", desc: "Títulos, certificados de notas y exámenes que pidió la escuela (TOEFL, IELTS, SAT o GRE, según el caso)." },
          { title: "Vínculos con tu país", desc: "Empleo, familia, bienes o un plan profesional concreto que explique por qué regresarás." },
        ]}
      />

      <Steps
        eyebrow="Paso a paso oficial"
        title="Cómo se tramita la visa F-1, en orden"
        steps={[
          { title: "Admisión e I-20", text: "Postulas a una escuela certificada por SEVP. Al admitirte y verificar tus fondos, la escuela emite tu I-20." },
          { title: "Pago SEVIS I-901", text: "Pagas la tarifa SEVIS con los datos de tu I-20. Guarda el comprobante para la entrevista." },
          { title: "Formulario DS-160", text: "Completas el DS-160 en línea. Cada respuesta debe ser coherente con tu I-20, tus documentos y tus redes." },
          { title: "Pago y cita", text: "Pagas la tasa de visa y agendas la entrevista en el consulado de tu país de nacionalidad o residencia." },
          { title: "Entrevista consular", text: "El oficial evalúa propósito académico, fondos y vínculos. Puede aprobar, negar (214(b)) o pedir trámite adicional (221(g))." },
          { title: "Viaje", text: "Puedes entrar a EE. UU. hasta 30 días antes de la fecha de inicio de tu programa." },
        ]}
        footer={
          <>
            <strong className="text-white">Dónde ayudamos:</strong> orientación para postular, llenado del DS-160, revisión documental y preparación de la entrevista. La admisión, el I-20 y la decisión no dependen de nosotros.
          </>
        }
      />

      <DataTable
        eyebrow="Costos oficiales"
        title="¿Cuánto cuesta la visa F-1?"
        intro="Estos pagos van directamente al gobierno de EE. UU. y no incluyen la matrícula ni nuestros honorarios."
        head={["Concepto", "Monto", "Cuándo se paga"]}
        rows={[
          ["Tarifa SEVIS I-901 (F-1)", "USD 350", "Antes de la entrevista, en fmjfee.com"],
          ["Tasa de solicitud de visa (MRV)", "USD 185", "Antes de agendar la cita"],
          ["Visa Integrity Fee", "USD 250", "Puede aplicarse; se cobra solo si la visa es emitida"],
          ["Matrícula y manutención", "Según tu I-20", "Directamente a la escuela y en tu estadía"],
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <AlertCards
        gray
        eyebrow="Cambios 2025-2026"
        title="Lo que cambió para los estudiantes F-1"
        intro="Si buscaste información hace un año, puede estar desactualizada. Estos cambios afectan cómo te preparas."
        items={[
          { title: "Entrevista presencial para casi todos", desc: "Desde septiembre de 2025 la mayoría de solicitantes debe entrevistarse en persona, y la cita debe pedirse en el país de nacionalidad o residencia." },
          { title: "Revisión de redes sociales", desc: "Desde 2025 se pide a los solicitantes F, M y J configurar sus perfiles de redes como públicos para su revisión. Lo que publicas debe ser coherente con tu solicitud." },
          { title: "Fin de la 'duración de estatus'", desc: "Desde el 15 de septiembre de 2026, los estudiantes son admitidos hasta una fecha fija según su I-20, con un máximo de 4 años. Para extender, se pide a USCIS con el formulario I-539, y el periodo de salida al terminar es de 30 días." },
          { title: "Visa Integrity Fee", desc: "Una tasa adicional de USD 250 que se cobra al emitir la visa. Confirma en el sitio oficial si aplica a tu caso." },
        ]}
        source={<Fuente updated={ACTUALIZADO} links={FUENTES} />}
      />

      <NumberedCards
        cols={4}
        eyebrow="Errores frecuentes"
        title="Los 4 errores que más rechazos F-1 causan"
        intro="La mayoría de negativas F-1 se basan en la sección 214(b): el oficial no quedó convencido de tu intención de estudiar y regresar."
        items={[
          { title: "No saber explicar el programa", desc: "Si no puedes decir por qué esa escuela, ese programa y por qué en EE. UU., el propósito académico se debilita." },
          { title: "Fondos sin origen claro", desc: "Depósitos grandes de último momento o un patrocinador sin ingresos comprobables generan dudas." },
          { title: "Plan de regreso vago", desc: "Decir 'no sé' sobre qué harás al terminar sugiere que el objetivo es quedarte." },
          { title: "Inconsistencias", desc: "Diferencias entre tu DS-160, tu I-20, tus documentos y tus redes sociales." },
        ]}
      />

      <SiNo
        gray
        eyebrow="Qué hace GoViaje aquí"
        title="Te acompañamos en la solicitud, no en la admisión"
        siTitle="Lo que sí hacemos"
        si={[
          "Te orientamos para elegir una escuela certificada y postular.",
          "Te asesoramos en el llenado del DS-160.",
          "Revisamos tu I-20, fondos y vínculos antes de la entrevista.",
          "Te preparamos para la entrevista F-1.",
        ]}
        noTitle="Lo que no hacemos"
        no={[
          "No conseguimos la admisión ni el I-20.",
          "No contactamos escuelas en tu nombre.",
          "No garantizamos la aprobación de la visa.",
          "No ofrecemos atajos para quedarte a trabajar.",
        ]}
      />

      <Filtro
        tipo="estudianteUsa"
        title="¿Tu perfil está listo para la visa F-1?"
        intro="Responde 3 preguntas. Si tu caso puede avanzar, nos envías tus respuestas por WhatsApp y te decimos qué servicio encaja contigo."
      />

      <Planes
        title="Elige el servicio para tu visa F-1"
        intro="La admisión, el I-20 y las tasas oficiales no están incluidos."
        planes={PLANES}
        service={SERVICE}
      />

      <Faq title="Dudas frecuentes sobre la visa de estudiante F-1" faqs={FAQS} />

      <CtaFinal
        title="¿Ya tienes tu I-20 o estás postulando?"
        text="Revisamos tu perfil antes de que pagues la matrícula y te preparamos para la entrevista, para que llegues con un expediente coherente."
        ctaLabel="Evalúa si tu perfil está listo"
        waHref={WA_GENERAL}
        service={SERVICE}
        extra={
          <>
            ¿Ya conseguiste un empleo en EE. UU.? Revisa la{" "}
            <a href="/visa-trabajo-usa" className="font-semibold text-[#00C896] underline underline-offset-2">
              visa de trabajo
            </a>
            . ¿Solo vas de visita? Revisa la{" "}
            <a href="/visa-usa" className="font-semibold text-[#00C896] underline underline-offset-2">
              visa de turismo B1/B2
            </a>
            .
          </>
        }
      />

      <GuideCards
        heading="Guías útiles antes de tu entrevista"
        posts={[
          { href: "/blog/como-llenar-ds160-paso-a-paso", title: "Cómo llenar el DS-160 paso a paso (2026)", excerpt: "Errores frecuentes y qué revisar antes de enviarlo." },
          { href: "/blog/como-estudiar-en-estados-unidos-desde-peru", title: "Cómo estudiar en Estados Unidos desde Perú (2026)", excerpt: "Escuela SEVP, I-20, fondos y visa F-1 en el orden correcto." },
          { href: "/blog/preguntas-entrevista-visa-estudiante-f1", title: "Preguntas en la entrevista de visa F-1 (2026)", excerpt: "Qué busca el oficial y cómo responder con claridad." },
        ]}
      />

      <SiteFooter />
      <StickyMobileBar filtroHref="#filtro" waHref={WA_GENERAL} service={SERVICE} />
    </main>
  );
}

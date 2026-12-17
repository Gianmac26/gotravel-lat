import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "Preguntas en la entrevista de visa F-1 y cómo responder (2026)",
  description:
    "Las preguntas más comunes en la entrevista de visa de estudiante F-1, qué busca el oficial con cada una y cómo responder con claridad. Errores que llevan a un rechazo 214(b).",
  alternates: { canonical: "https://goviaje.uk/blog/preguntas-entrevista-visa-estudiante-f1" },
  openGraph: {
    title: "Preguntas en la entrevista de visa F-1 y cómo responder (2026)",
    description:
      "Las preguntas más comunes en la entrevista de visa de estudiante F-1, qué busca el oficial con cada una y cómo responder con claridad. Errores que llevan a un rechazo 214(b).",
    url: "https://goviaje.uk/blog/preguntas-entrevista-visa-estudiante-f1",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20tengo%20mi%20I-20%20y%20quiero%20prepararme%20para%20la%20entrevista%20de%20visa%20F-1.`;

const SECTIONS = [
  {
    heading: "Qué evalúa el oficial en una entrevista F-1",
    blocks: [
      { type: "p" as const, text: "El oficial consular debe convencerse de tres cosas: que eres un estudiante genuino (propósito académico real), que puedes pagar lo que indica tu I-20 y que tienes razones para regresar a tu país al terminar. Si alguna de las tres no queda clara, la respuesta habitual es una negativa bajo la sección 214(b) de la ley de inmigración." },
      { type: "p" as const, text: "Las respuestas deben ser cortas, concretas y coherentes con tu DS-160 y tu I-20. No se trata de memorizar un guion: el oficial nota cuando una respuesta está aprendida y no sale de tu propia experiencia." },
    ],
  },
  {
    heading: "Preguntas sobre tu plan de estudios",
    blocks: [
      {
        type: "list" as const,
        items: [
          "¿Qué vas a estudiar? Responde con el nombre exacto del programa y en una frase qué aprenderás.",
          "¿Por qué elegiste esta universidad? Menciona razones específicas: el plan de estudios, un curso, un laboratorio, la ubicación o el costo, no solo el ranking.",
          "¿A qué otras escuelas postulaste? Es normal haber postulado a varias; responde con naturalidad.",
          "¿Por qué no estudias esto en tu país? Explica qué te aporta el programa en EE. UU. que no encuentras localmente, sin desmerecer tu país.",
          "¿Cómo encaja este programa con lo que estudiaste o trabajaste antes? El oficial busca continuidad lógica en tu trayectoria.",
        ],
      },
    ],
  },
  {
    heading: "Preguntas sobre cómo pagarás tus estudios",
    blocks: [
      {
        type: "list" as const,
        items: [
          "¿Quién paga tus estudios? Di el nombre y el vínculo del patrocinador (por ejemplo, tus padres) o si es una beca o préstamo.",
          "¿A qué se dedica tu patrocinador y cuánto gana? Debes conocer la respuesta con precisión razonable.",
          "¿Cuánto cuesta tu programa por año? Debe coincidir con el costo de tu I-20.",
          "¿Tienes una beca? Si la tienes, lleva la carta y conoce el monto y las condiciones.",
        ],
      },
      { type: "callout" as const, text: "Una señal de alerta frecuente es que el estudiante no sepa cuánto cuesta su programa o cómo se financia. Aunque pague tu familia, tú debes conocer las cifras." },
    ],
  },
  {
    heading: "Preguntas sobre tus vínculos y tu regreso",
    blocks: [
      {
        type: "list" as const,
        items: [
          "¿Qué harás al terminar tus estudios? Describe un plan concreto en tu país: un puesto, un negocio familiar, una línea de carrera.",
          "¿Tienes familia en EE. UU.? Responde con la verdad. Tener familiares allá no es motivo de rechazo por sí mismo; ocultarlo sí es un problema.",
          "¿Trabajas actualmente? Si trabajas, explica tu cargo y si tu empleador te espera o valorará el título.",
          "¿Has viajado antes? Menciona tus viajes y que cumpliste las condiciones de cada visa.",
        ],
      },
      { type: "p" as const, text: "Evita respuestas como 'veré qué oportunidades salen allá' o 'me gustaría quedarme a trabajar'. Aunque existan opciones legales como el OPT, el oficial evalúa tu intención de regresar." },
    ],
  },
  {
    heading: "Qué documentos llevar a la entrevista",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Pasaporte vigente al menos 6 meses más allá de tu estadía prevista.",
          "Formulario I-20 firmado.",
          "Comprobante de pago de la tarifa SEVIS I-901.",
          "Página de confirmación del DS-160 y de la cita.",
          "Pruebas de fondos: extractos bancarios, carta del patrocinador, beca o préstamo.",
          "Títulos, notas y resultados de exámenes (TOEFL, IELTS, SAT o GRE) que pidió la escuela.",
        ],
      },
      { type: "p" as const, text: "Es posible que el oficial no te pida ningún documento. Llévalos organizados igual, pero céntrate en responder con claridad." },
    ],
  },
  {
    heading: "Errores que llevan a un rechazo 214(b)",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Respuestas memorizadas que no coinciden con tu historia real.",
          "No saber el nombre del programa, su duración o su costo.",
          "Contradicciones entre lo que dices, el DS-160 y tus redes sociales.",
          "Un plan de estudios que no tiene relación con tu perfil (por ejemplo, un profesional de 35 años que se inscribe en un curso básico de inglés sin justificación).",
          "Hablar de trabajar en EE. UU. como objetivo principal.",
        ],
      },
      { type: "p" as const, text: "Si te niegan la visa, puedes volver a aplicar, pero conviene hacerlo solo cuando algo haya cambiado: mejor justificación del programa, fondos más claros o vínculos más sólidos." },
      { type: "callout" as const, text: "GoViaje es una asesoría privada, no afiliada al Gobierno de EE. UU., al Departamento de Estado ni a ninguna embajada. No conseguimos admisiones ni empleo y no garantizamos aprobaciones: te orientamos y te ayudamos a preparar el DS-160, los documentos y la entrevista." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Cuánto dura la entrevista de visa F-1?",
    a: "Normalmente entre 2 y 5 minutos. Por eso cada respuesta debe ser breve y directa: el oficial decide con poca información.",
  },
  {
    q: "¿La entrevista F-1 es en inglés?",
    a: "Puede ser en inglés o en español, según el oficial. Como vas a estudiar en inglés, es frecuente que hagan algunas preguntas en ese idioma. Prepárate para responder con soltura en ambos.",
  },
  {
    q: "¿Qué pasa si me dan el formulario 221(g)?",
    a: "Significa que tu caso necesita un trámite administrativo adicional o documentos extra. No es una negativa definitiva: sigue las instrucciones del formulario y espera la decisión.",
  },
  {
    q: "¿Mis redes sociales influyen en la entrevista?",
    a: "Sí. Desde 2025 se pide a los solicitantes F, M y J configurar sus perfiles de redes como públicos para su revisión. Lo que publicas debe ser coherente con tu solicitud.",
  },
  {
    q: "¿Puedo volver a aplicar si me niegan la F-1?",
    a: "Sí, no hay un tiempo mínimo de espera. Pero repetir la misma solicitud suele dar el mismo resultado. Revisa qué faltó (propósito, fondos o vínculos) y corrígelo antes de pagar otra tasa.",
  },
];

export default function PreguntasEntrevistaVisaEstudianteF1() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Preguntas en la entrevista de visa F-1", item: "https://goviaje.uk/blog/preguntas-entrevista-visa-estudiante-f1" },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Preguntas en la entrevista de visa de estudiante F-1 y cómo responderlas (2026)",
    description: "Las preguntas más comunes en la entrevista de visa de estudiante F-1, qué busca el oficial con cada una y cómo responder con claridad. Errores que llevan a un rechazo 214(b).",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/preguntas-entrevista-visa-estudiante-f1",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Preparación de la entrevista consular para la visa de estudiante F-1",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa USA"
        service="visa-estudiante-usa"
        title="Preguntas en la entrevista de visa de estudiante F-1 y cómo responderlas (2026)"
        dek="La entrevista F-1 dura pocos minutos y gira alrededor de tres temas: tu propósito académico, cómo pagarás tus estudios y por qué volverás a tu país. Estas son las preguntas más frecuentes y lo que el oficial quiere comprobar con cada una."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-estudiante-usa#filtro"
        relatedLabel="Evaluar mi caso F-1 en 3 preguntas"
        ctaHeading="¿Ya tienes tu I-20 y fecha de entrevista?"
        ctaText="Practicamos contigo las preguntas según tu perfil y revisamos que tu DS-160, tu I-20 y tus documentos cuenten la misma historia. No garantizamos la aprobación: te ayudamos a llegar preparado."
      >
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm">
          <p className="font-semibold text-[#0B1F3A]">Fuentes oficiales</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <a href="https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Travel.state.gov: Visa de estudiante (F y M)
              </a>
            </li>
            <li>
              <a href="https://studyinthestates.dhs.gov/school-search" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Study in the States (DHS): buscador de escuelas certificadas por SEVP
              </a>
            </li>
            <li>
              <a href="https://www.fmjfee.com/" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → FMJfee.com: pago oficial de la tarifa SEVIS I-901
              </a>
            </li>
            <li>
              <a href="https://educationusa.state.gov/" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → EducationUSA: red oficial de asesoría para estudiar en EE. UU.
              </a>
            </li>
          </ul>
          <p className="mt-2 text-slate-500">Verificado: diciembre 2026. Las tasas y reglas pueden cambiar; confirma siempre en la fuente oficial antes de pagar.</p>
        </div>
        <nav className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <p className="text-sm font-semibold text-[#0B1F3A]">Sigue leyendo</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/visa-estudiante-usa" className="text-sm text-[#008F6B] hover:underline">
                → Visa de estudiante F-1: requisitos y asesoría
              </Link>
            </li>
            <li>
              <Link href="/blog/como-estudiar-en-estados-unidos-desde-peru" className="text-sm text-[#008F6B] hover:underline">
                → Cómo estudiar en Estados Unidos desde Perú: guía paso a paso
              </Link>
            </li>
            <li>
              <Link href="/blog/me-negaron-la-visa-americana" className="text-sm text-[#008F6B] hover:underline">
                → Me negaron la visa americana: qué hacer
              </Link>
            </li>
          </ul>
        </nav>
        <WALink
          href={WA_URL}
          cta_position="middle"
          service="visa-estudiante-usa"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1fb855]"
        >
          Escribir a WhatsApp — Preparar mi entrevista F-1
        </WALink>
      </ArticleLayout>
    </>
  );
}

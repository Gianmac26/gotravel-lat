import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "Carta de explicación para el permiso de estudio de Canadá (2026)",
  description:
    "Cómo escribir la carta de explicación (plan de estudios) para el IRCC: estructura, qué incluir, errores que causan rechazos y los motivos de negativa más comunes en permisos de estudio.",
  alternates: { canonical: "https://goviaje.uk/blog/carta-explicacion-permiso-estudio-canada" },
  openGraph: {
    title: "Carta de explicación para el permiso de estudio de Canadá (2026)",
    description:
      "Cómo escribir la carta de explicación (plan de estudios) para el IRCC: estructura, qué incluir, errores que causan rechazos y los motivos de negativa más comunes en permisos de estudio.",
    url: "https://goviaje.uk/blog/carta-explicacion-permiso-estudio-canada",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20voy%20a%20pedir%20permiso%20de%20estudio%20en%20Canad%C3%A1%20y%20necesito%20ayuda%20con%20mi%20carta%20de%20explicaci%C3%B3n.`;

const SECTIONS = [
  {
    heading: "Qué es la carta de explicación y por qué pesa tanto",
    blocks: [
      { type: "p" as const, text: "La carta de explicación (también llamada plan de estudios o statement of purpose) es un documento que subes al portal del IRCC junto con tu solicitud de permiso de estudio. El IRCC la recomienda porque permite al oficial entender tus objetivos y tu situación." },
      { type: "p" as const, text: "Como en Canadá no hay entrevista consular, cualquier vacío en el expediente pesa más. Una buena carta no reemplaza los documentos, pero conecta las piezas: tu formación, el programa, el dinero y tu plan de regreso." },
    ],
  },
  {
    heading: "Por qué niegan permisos de estudio (y qué debe responder tu carta)",
    blocks: [
      { type: "p" as const, text: "Las negativas de permisos de estudio suelen basarse en que el oficial no quedó convencido de que saldrás de Canadá al terminar tu estadía. Las razones que más aparecen en las cartas de rechazo son:" },
      {
        type: "list" as const,
        items: [
          "Propósito de la visita: el programa no parece coherente con tu formación o tu carrera.",
          "Recursos financieros: los fondos no alcanzan o su origen no está claro.",
          "Vínculos familiares y situación en tu país: no se ve qué te espera al volver.",
          "Situación laboral actual: el oficial no ve un empleo, negocio o plan profesional que justifique el regreso.",
        ],
      },
      { type: "p" as const, text: "Tu carta debe adelantarse a cada una de estas dudas. Desde julio de 2025, las cartas de rechazo del IRCC incluyen las notas del oficial, así que si ya te negaron una vez, úsalas como guía." },
    ],
  },
  {
    heading: "Estructura recomendada de la carta",
    blocks: [
      {
        type: "list" as const,
        items: [
          "1. Presentación: quién eres, qué estudiaste y a qué te dedicas hoy. Dos o tres líneas.",
          "2. El programa: nombre exacto, institución designada (DLI), duración y fecha de inicio.",
          "3. Por qué ese programa: qué te aporta concretamente y cómo conecta con tu formación y tu experiencia.",
          "4. Por qué en Canadá y por qué esa institución: razones específicas, no frases de folleto.",
          "5. Cómo lo pagarás: quién financia, con qué fondos y dónde está el respaldo en tu expediente.",
          "6. Tu plan al terminar: puesto, negocio o línea de carrera en tu país, con datos concretos.",
          "7. Vínculos: familia, empleo, propiedades o compromisos que te esperan.",
          "8. Cierre: compromiso de cumplir las condiciones del permiso.",
        ],
      },
      { type: "p" as const, text: "Extensión sugerida: una a dos páginas. Escribe en inglés o francés, o adjunta traducción si la redactas en español." },
    ],
  },
  {
    heading: "Cómo explicar los puntos difíciles",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Cambio de carrera: explica el motivo y cómo el nuevo programa encaja con un objetivo profesional concreto.",
          "Retroceso académico (por ejemplo, un profesional con título que postula a un diploma de college): justifica qué habilidad práctica te falta y por qué ese programa la cubre.",
          "Años sin estudiar: describe qué hiciste en ese tiempo y por qué ahora es el momento.",
          "Rechazo previo: menciónalo con transparencia y explica qué cambió desde entonces.",
          "Viajas con familia: explica cómo se mantendrán y qué vínculos conservas en tu país.",
        ],
      },
    ],
  },
  {
    heading: "Errores que debilitan la carta",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Usar una plantilla de internet: el oficial lee cientos y reconoce los textos genéricos.",
          "Hablar de quedarte a vivir o de la residencia permanente como objetivo principal.",
          "Centrar la carta en trabajar durante los estudios.",
          "Afirmar cosas que tus documentos no respaldan (montos, cargos, fechas).",
          "Elogiar a Canadá en lugar de explicar tu plan.",
          "Extenderte demasiado: la claridad pesa más que la longitud.",
        ],
      },
    ],
  },
  {
    heading: "Lista de verificación antes de enviar",
    blocks: [
      {
        type: "list" as const,
        items: [
          "El nombre del programa, la institución y las fechas coinciden con tu carta de aceptación.",
          "Los montos coinciden con tus extractos y la carta de tu patrocinador.",
          "Tu historial laboral coincide con tu CV y tus cartas de trabajo.",
          "Tu plan de regreso es concreto y verificable.",
          "Revisaste ortografía y traducción.",
        ],
      },
      { type: "callout" as const, text: "GoViaje es una asesoría privada, no afiliada al Gobierno de Canadá, al IRCC ni a ninguna embajada. No conseguimos admisiones ni empleo y no garantizamos aprobaciones: te orientamos y te ayudamos a preparar la solicitud y la documentación." },
    ],
  },
];

const FAQS = [
  {
    q: "¿La carta de explicación es obligatoria para el permiso de estudio?",
    a: "El IRCC la recomienda aunque no siempre la exige. En la práctica es muy importante: es el único documento donde explicas tu plan con tus propias palabras, ya que no hay entrevista.",
  },
  {
    q: "¿En qué idioma escribo la carta?",
    a: "En inglés o francés. Si la redactas en otro idioma, debes adjuntar una traducción según las reglas de traducción del IRCC.",
  },
  {
    q: "¿Cuánto debe medir la carta de explicación?",
    a: "Entre una y dos páginas suele ser suficiente. Lo importante es que responda con datos concretos por qué ese programa, cómo lo pagarás y qué harás al volver.",
  },
  {
    q: "¿Puedo mencionar que quiero quedarme en Canadá después?",
    a: "El permiso de estudio es temporal y el oficial debe convencerse de que saldrás de Canadá al terminar tu estadía. Centra la carta en tu plan de estudios y en tu regreso; plantear la residencia como objetivo principal debilita la solicitud.",
  },
  {
    q: "¿GoViaje escribe la carta por mí?",
    a: "Te ayudamos a redactarla a partir de tu información real y la revisamos para que sea coherente con tus documentos. No usamos plantillas genéricas y no garantizamos la aprobación.",
  },
];

export default function CartaExplicacionPermisoEstudioCanada() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Carta de explicación para el permiso de estudio", item: "https://goviaje.uk/blog/carta-explicacion-permiso-estudio-canada" },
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
    headline: "Carta de explicación para el permiso de estudio de Canadá: cómo escribirla (2026)",
    description: "Cómo escribir la carta de explicación (plan de estudios) para el IRCC: estructura, qué incluir, errores que causan rechazos y los motivos de negativa más comunes en permisos de estudio.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/carta-explicacion-permiso-estudio-canada",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Carta de explicación o plan de estudios para el permiso de estudio de Canadá",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa Canadá"
        service="visa-estudiante-canada"
        title="Carta de explicación para el permiso de estudio de Canadá: cómo escribirla (2026)"
        dek="En Canadá no hay entrevista: el oficial del IRCC decide con tu expediente, y la carta de explicación es el único lugar donde cuentas tu plan con tus palabras. Debe responder tres preguntas: por qué ese programa, cómo lo pagarás y qué harás al volver."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-estudiante-canada#filtro"
        relatedLabel="Evaluar mi caso de estudios en 3 preguntas"
        ctaHeading="¿Quieres que tu carta de explicación cuente tu historia con claridad?"
        ctaText="Trabajamos contigo una carta basada en tu perfil real, coherente con tus fondos y tus documentos. No usamos plantillas genéricas ni garantizamos la aprobación."
      >
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm">
          <p className="font-semibold text-[#0B1F3A]">Fuentes oficiales</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Permiso de estudio, quién puede aplicar
              </a>
            </li>
            <li>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Prueba de apoyo financiero (montos vigentes)
              </a>
            </li>
            <li>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Lista oficial de instituciones designadas (DLI)
              </a>
            </li>
            <li>
              <a href="https://ircc.canada.ca/english/information/fees/fees.asp" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Tarifas vigentes
              </a>
            </li>
            <li>
              <a href="https://www.quebec.ca/en/education/study-quebec/required-conditions/costs-studies" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Gobierno de Quebec: costos de estudio y montos de manutención
              </a>
            </li>
          </ul>
          <p className="mt-2 text-slate-500">Verificado: diciembre 2026. Las tasas y reglas pueden cambiar; confirma siempre en la fuente oficial antes de pagar.</p>
        </div>
        <nav className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <p className="text-sm font-semibold text-[#0B1F3A]">Sigue leyendo</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/visa-estudiante-canada" className="text-sm text-[#008F6B] hover:underline">
                → Permiso de estudio Canadá: requisitos y asesoría
              </Link>
            </li>
            <li>
              <Link href="/blog/cuanto-dinero-necesito-estudiar-en-canada" className="text-sm text-[#008F6B] hover:underline">
                → ¿Cuánto dinero necesito para estudiar en Canadá?
              </Link>
            </li>
            <li>
              <Link href="/blog/visa-canadiense-rechazada-que-hacer" className="text-sm text-[#008F6B] hover:underline">
                → Visa canadiense rechazada: qué hacer
              </Link>
            </li>
          </ul>
        </nav>
        <WALink
          href={WA_URL}
          cta_position="middle"
          service="visa-estudiante-canada"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1fb855]"
        >
          Escribir a WhatsApp — Ayuda con mi carta
        </WALink>
      </ArticleLayout>
    </>
  );
}

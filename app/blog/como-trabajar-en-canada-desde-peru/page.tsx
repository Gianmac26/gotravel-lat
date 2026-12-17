import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "Cómo trabajar en Canadá desde Perú: rutas legales 2026",
  description:
    "Las rutas reales para obtener un permiso de trabajo en Canadá desde Perú, Colombia, Ecuador o México: LMIA, tratados de libre comercio, permisos abiertos. Quién inicia el trámite y cuánto cuesta.",
  alternates: { canonical: "https://goviaje.uk/blog/como-trabajar-en-canada-desde-peru" },
  openGraph: {
    title: "Cómo trabajar en Canadá desde Perú: rutas legales 2026",
    description:
      "Las rutas reales para obtener un permiso de trabajo en Canadá desde Perú, Colombia, Ecuador o México: LMIA, tratados de libre comercio, permisos abiertos. Quién inicia el trámite y cuánto cuesta.",
    url: "https://goviaje.uk/blog/como-trabajar-en-canada-desde-peru",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20ya%20tengo%20una%20oferta%20de%20empleo%20en%20Canad%C3%A1%20y%20quiero%20orientaci%C3%B3n%20para%20el%20permiso%20de%20trabajo.`;

const SECTIONS = [
  {
    heading: "Respuesta corta: ¿se puede trabajar en Canadá sin oferta de empleo?",
    blocks: [
      { type: "p" as const, text: "En la mayoría de casos, no. El permiso de trabajo más común es el cerrado: está ligado a un empleador específico que obtuvo una LMIA o registró tu oferta en el portal del IRCC. Los permisos abiertos existen, pero solo para situaciones concretas como cónyuges de ciertos estudiantes o trabajadores, o graduados de instituciones canadienses." },
      { type: "p" as const, text: "Perú, Colombia, Ecuador y México no participan en el programa International Experience Canada (Working Holiday) en la temporada 2026, así que esa vía no está disponible para estas nacionalidades." },
      { type: "callout" as const, text: "Con visa de visitante no se puede trabajar en Canadá. Viajar como turista con la intención de buscar empleo puede considerarse una falsa declaración y afectar tus solicitudes futuras." },
    ],
  },
  {
    heading: "Ruta 1: oferta con LMIA (la más común)",
    blocks: [
      { type: "p" as const, text: "La LMIA (evaluación de impacto en el mercado laboral) es un trámite que hace el empleador ante el gobierno canadiense para demostrar que necesita contratar a un extranjero porque no encontró a un canadiense o residente para el puesto." },
      {
        type: "list" as const,
        items: [
          "El empleador publica el puesto, demuestra su búsqueda local y paga la tasa de CAD 1,000. No puede cobrarte esa tasa.",
          "Si la LMIA es positiva, el empleador te entrega una copia y el número.",
          "Con eso tú presentas la solicitud de permiso de trabajo cerrado ante el IRCC.",
        ],
      },
    ],
  },
  {
    heading: "Ruta 2: ofertas exentas de LMIA (tratados de libre comercio)",
    blocks: [
      { type: "p" as const, text: "Algunos tratados permiten que ciertos profesionales y técnicos trabajen en Canadá sin LMIA, siempre con una oferta de empleo que encaje en la categoría del tratado. En estos casos el empleador registra la oferta en el portal del IRCC y paga CAD 230." },
      {
        type: "list" as const,
        items: [
          "Perú: Tratado de Libre Comercio Canadá-Perú y el CPTPP, para profesionales y técnicos en ocupaciones de la lista.",
          "Colombia: Tratado de Libre Comercio Canadá-Colombia.",
          "México: T-MEC (CUSMA) y CPTPP.",
          "Traslados dentro de una empresa: si trabajas en una multinacional con presencia en Canadá.",
        ],
      },
      { type: "p" as const, text: "Cada tratado tiene su lista de ocupaciones y requisitos de título o experiencia. Revisa la categoría exacta antes de iniciar." },
    ],
  },
  {
    heading: "Ruta 3: permisos abiertos (casos específicos)",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Cónyuges o parejas de estudiantes de maestría, doctorado o ciertos programas profesionales.",
          "Cónyuges de ciertos trabajadores calificados con permiso en Canadá.",
          "Graduados de programas elegibles en instituciones designadas (permiso de posgraduación).",
        ],
      },
      { type: "p" as const, text: "Desde 2024 estas reglas son más restrictivas, así que confirma tu elegibilidad en el sitio del IRCC antes de planificar." },
    ],
  },
  {
    heading: "Requisitos y costos para el trabajador",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Oferta o contrato de un empleador canadiense, con puesto, salario y condiciones.",
          "Número de LMIA o número de oferta del portal del IRCC.",
          "Títulos, certificados y cartas laborales que demuestren la experiencia que pide el puesto.",
          "Tasa del permiso de trabajo: CAD 155.",
          "Biométricos: CAD 85, si no los tienes vigentes.",
          "Permiso abierto: se suma la tasa de titular de permiso abierto de CAD 100.",
          "Examen médico, si el puesto o tu país lo requieren.",
        ],
      },
    ],
  },
  {
    heading: "Dónde buscar empleo de forma segura",
    blocks: [
      { type: "p" as const, text: "El portal oficial Job Bank del Gobierno de Canadá publica ofertas, y algunas indican que el empleador acepta candidatos extranjeros. También puedes postular directamente en los sitios de las empresas o a través de tu red profesional." },
      { type: "p" as const, text: "Desconfía de cualquier persona o agencia que te 'venda' una oferta de trabajo o una LMIA. Un empleador legítimo no cobra por el puesto." },
      { type: "callout" as const, text: "GoViaje no consigue empleo, no vende ofertas de trabajo y no tramita la LMIA. Cuando ya tienes la oferta, te ayudamos con la solicitud ante el IRCC y la revisión documental." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Los peruanos pueden aplicar al Working Holiday de Canadá?",
    a: "No. En la temporada 2026, International Experience Canada solo incluye a Chile y Costa Rica en Latinoamérica. Perú, Colombia, Ecuador y México no participan.",
  },
  {
    q: "¿Cuánto cuesta el permiso de trabajo de Canadá?",
    a: "La tasa oficial es CAD 155, más CAD 85 de biométricos si no los tienes vigentes. En un permiso abierto se suma la tasa de titular de CAD 100. La LMIA (CAD 1,000) y el registro de la oferta (CAD 230) los paga el empleador.",
  },
  {
    q: "¿Cuánto demora el permiso de trabajo?",
    a: "Depende de la ruta. La LMIA puede tomar semanas o meses antes de que puedas aplicar. Después, el IRCC publica los tiempos de procesamiento por país en su sitio oficial.",
  },
  {
    q: "¿Mi familia puede ir conmigo?",
    a: "Depende de tu permiso. Los cónyuges de ciertos trabajadores calificados pueden pedir un permiso de trabajo abierto, y tus hijos pueden estudiar. Revisa las reglas vigentes para tu categoría.",
  },
  {
    q: "¿GoViaje me consigue trabajo en Canadá?",
    a: "No. No conseguimos empleo, no vendemos ofertas ni tramitamos la LMIA. Si ya tienes la oferta, te ayudamos con la solicitud ante el IRCC y la revisión documental.",
  },
];

export default function ComoTrabajarEnCanadaDesdePeru() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Cómo trabajar en Canadá desde Perú", item: "https://goviaje.uk/blog/como-trabajar-en-canada-desde-peru" },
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
    headline: "Cómo trabajar en Canadá desde Perú: rutas legales y requisitos (2026)",
    description: "Las rutas reales para obtener un permiso de trabajo en Canadá desde Perú, Colombia, Ecuador o México: LMIA, tratados de libre comercio, permisos abiertos. Quién inicia el trámite y cuánto cuesta.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/como-trabajar-en-canada-desde-peru",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Permiso de trabajo de Canadá para peruanos y latinoamericanos: LMIA, exentos de LMIA y permisos abiertos",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa Canadá"
        service="visa-trabajo-canada"
        title="Cómo trabajar en Canadá desde Perú: rutas legales y requisitos (2026)"
        dek="Para trabajar en Canadá casi siempre necesitas primero una oferta de un empleador canadiense, que obtiene una LMIA o registra la oferta en el portal del IRCC. Con eso tú pides el permiso de trabajo. Te explicamos cada ruta y cuál puede aplicar a tu perfil."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-trabajo-canada#filtro"
        relatedLabel="Evaluar mi caso de trabajo en 3 preguntas"
        ctaHeading="¿Ya tienes una oferta de empleo en Canadá?"
        ctaText="Revisamos qué ruta te corresponde y te ayudamos con la solicitud ante el IRCC y la documentación. No conseguimos empleo ni garantizamos la aprobación."
      >
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm">
          <p className="font-semibold text-[#0B1F3A]">Fuentes oficiales</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Permiso de trabajo, quién puede aplicar
              </a>
            </li>
            <li>
              <a href="https://www.canada.ca/en/employment-social-development/services/foreign-workers.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Employment and Social Development Canada: qué es la LMIA
              </a>
            </li>
            <li>
              <a href="https://www.jobbank.gc.ca/" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Job Bank: portal oficial de empleo del Gobierno de Canadá
              </a>
            </li>
            <li>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Protégete del fraude migratorio
              </a>
            </li>
            <li>
              <a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/operational-bulletins-manuals/temporary-residents/foreign-workers/international-free-trade-agreements.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → IRCC: Tratados de libre comercio y entrada temporal (International Mobility Program)
              </a>
            </li>
          </ul>
          <p className="mt-2 text-slate-500">Verificado: diciembre 2026. Las tasas y reglas pueden cambiar; confirma siempre en la fuente oficial antes de pagar.</p>
        </div>
        <nav className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <p className="text-sm font-semibold text-[#0B1F3A]">Sigue leyendo</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/visa-trabajo-canada" className="text-sm text-[#008F6B] hover:underline">
                → Permiso de trabajo Canadá: rutas y asesoría
              </Link>
            </li>
            <li>
              <Link href="/blog/lmia-canada-que-es-ofertas-falsas" className="text-sm text-[#008F6B] hover:underline">
                → LMIA: qué es y cómo detectar ofertas falsas en Canadá
              </Link>
            </li>
            <li>
              <Link href="/blog/como-trabajar-legalmente-en-estados-unidos" className="text-sm text-[#008F6B] hover:underline">
                → Cómo trabajar legalmente en Estados Unidos
              </Link>
            </li>
          </ul>
        </nav>
        <WALink
          href={WA_URL}
          cta_position="middle"
          service="visa-trabajo-canada"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1fb855]"
        >
          Escribir a WhatsApp — Ya tengo oferta en Canadá
        </WALink>
      </ArticleLayout>
    </>
  );
}

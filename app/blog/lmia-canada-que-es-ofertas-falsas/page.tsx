import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "LMIA en Canadá: qué es, quién la paga y cómo detectar ofertas falsas",
  description:
    "La LMIA la tramita y la paga el empleador (CAD 1,000), nunca el trabajador. Cómo verificar una oferta de trabajo en Canadá y las señales de estafa más comunes en Latinoamérica.",
  alternates: { canonical: "https://goviaje.uk/blog/lmia-canada-que-es-ofertas-falsas" },
  openGraph: {
    title: "LMIA en Canadá: qué es, quién la paga y cómo detectar ofertas falsas",
    description:
      "La LMIA la tramita y la paga el empleador (CAD 1,000), nunca el trabajador. Cómo verificar una oferta de trabajo en Canadá y las señales de estafa más comunes en Latinoamérica.",
    url: "https://goviaje.uk/blog/lmia-canada-que-es-ofertas-falsas",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20tengo%20una%20oferta%20de%20trabajo%20en%20Canad%C3%A1%20con%20LMIA%20y%20quiero%20que%20revisen%20mi%20caso.`;

const SECTIONS = [
  {
    heading: "Qué es la LMIA, en una frase",
    blocks: [
      { type: "p" as const, text: "La LMIA (Labour Market Impact Assessment, evaluación de impacto en el mercado laboral) es la autorización que el empleador canadiense obtiene del Ministerio de Empleo y Desarrollo Social de Canadá (ESDC) para demostrar que necesita contratar a un trabajador extranjero porque no encontró a un canadiense o residente permanente para el puesto." },
      { type: "p" as const, text: "Con una LMIA positiva, el trabajador puede solicitar al IRCC un permiso de trabajo cerrado para ese empleador, ese puesto y esa ubicación." },
    ],
  },
  {
    heading: "Quién la tramita y quién la paga",
    blocks: [
      {
        type: "list" as const,
        items: [
          "La tramita el empleador, no el trabajador.",
          "La tasa es de CAD 1,000 por puesto y la paga el empleador.",
          "La ley prohíbe que el empleador recupere ese costo cobrándole al trabajador, directa o indirectamente.",
          "Algunas ofertas están exentas de LMIA (por ejemplo, bajo tratados de libre comercio). En ese caso el empleador registra la oferta en el portal del IRCC y paga CAD 230.",
        ],
      },
      { type: "callout" as const, text: "Si alguien te pide dinero 'por la LMIA', 'por el contrato' o 'por el cupo', es una señal clara de estafa." },
    ],
  },
  {
    heading: "Cómo verificar que tu oferta es real",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Pide el número de LMIA y una copia de la carta de decisión positiva, o el número de oferta del portal del IRCC si el puesto está exento.",
          "Verifica que la empresa exista: sitio web, dirección física en Canadá, teléfono y presencia en registros públicos.",
          "Busca la oferta en Job Bank: muchas empresas que piden LMIA deben publicar el puesto ahí.",
          "Revisa que el puesto, el salario y la ubicación del contrato coincidan con los de la LMIA.",
          "Confirma que te comunicas con correos corporativos, no solo por WhatsApp o redes sociales.",
        ],
      },
      { type: "p" as const, text: "El gobierno canadiense publica periódicamente la lista de empleadores que obtuvieron LMIA positivas en su portal de datos abiertos, y también la lista de empleadores sancionados por incumplir las reglas." },
    ],
  },
  {
    heading: "8 señales de estafa en ofertas de trabajo para Canadá",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Te cobran por el puesto, por la LMIA o por 'tramitar la visa de trabajo'.",
          "Te prometen el permiso 'garantizado'. La decisión es del oficial del IRCC.",
          "Te ofrecen trabajo sin entrevista ni proceso de selección.",
          "El salario es muy superior al del mercado para ese puesto.",
          "Te piden pagar a personas naturales, billeteras digitales o criptomonedas.",
          "Te sugieren entrar con visa de visitante y 'cambiar de estatus allá'.",
          "No pueden darte un número de LMIA o de oferta.",
          "Te presionan con plazos urgentes para pagar.",
        ],
      },
    ],
  },
  {
    heading: "Qué hacer si sospechas de una estafa",
    blocks: [
      {
        type: "list" as const,
        items: [
          "No pagues nada más y guarda todas las pruebas: chats, comprobantes, contratos y nombres.",
          "Denuncia en tu país ante la policía o la fiscalía especializada en fraudes.",
          "Reporta el caso al Gobierno de Canadá siguiendo la guía oficial del IRCC sobre fraude migratorio.",
          "No entregues más documentos personales a esa persona o agencia.",
        ],
      },
    ],
  },
  {
    heading: "Después de la LMIA: tu solicitud ante el IRCC",
    blocks: [
      { type: "p" as const, text: "Con la LMIA positiva o el número de oferta, tú creas tu cuenta en el IRCC, completas los formularios, subes tus documentos (oferta, títulos, cartas de experiencia, pasaporte) y pagas CAD 155 de tasa más CAD 85 de biométricos si no los tienes vigentes. Si se aprueba, el permiso se emite al ingresar a Canadá." },
      { type: "callout" as const, text: "GoViaje es una asesoría privada, no afiliada al Gobierno de Canadá, al IRCC ni a ninguna embajada. No conseguimos admisiones ni empleo y no garantizamos aprobaciones: te orientamos y te ayudamos a preparar la solicitud y la documentación." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Cuánto cuesta una LMIA?",
    a: "La tasa oficial es CAD 1,000 por puesto y la paga el empleador. La ley le prohíbe cobrársela al trabajador.",
  },
  {
    q: "¿Puedo pedir una LMIA yo mismo?",
    a: "No. La LMIA la solicita el empleador canadiense ante ESDC. El trabajador participa después, solicitando el permiso de trabajo ante el IRCC con el número de LMIA.",
  },
  {
    q: "¿Una LMIA positiva garantiza el permiso de trabajo?",
    a: "No. Te permite solicitarlo, pero el oficial del IRCC evalúa tu experiencia, tus documentos y tu admisibilidad antes de decidir.",
  },
  {
    q: "¿Cómo sé si un empleador canadiense es confiable?",
    a: "Verifica que la empresa exista, que la oferta tenga número de LMIA o de oferta del IRCC, que el puesto aparezca en Job Bank y que no te cobren por el empleo. El gobierno también publica listas de empleadores con LMIA aprobadas y de empleadores sancionados.",
  },
  {
    q: "¿GoViaje puede conseguirme una LMIA?",
    a: "No. No conseguimos empleo, no vendemos ofertas ni tramitamos la LMIA. Si ya tienes una oferta, revisamos contigo la documentación y te ayudamos con la solicitud ante el IRCC.",
  },
];

export default function LmiaCanadaQueEsOfertasFalsas() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "LMIA: qué es y cómo detectar ofertas falsas", item: "https://goviaje.uk/blog/lmia-canada-que-es-ofertas-falsas" },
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
    headline: "LMIA en Canadá: qué es, quién la paga y cómo detectar ofertas falsas (2026)",
    description: "La LMIA la tramita y la paga el empleador (CAD 1,000), nunca el trabajador. Cómo verificar una oferta de trabajo en Canadá y las señales de estafa más comunes en Latinoamérica.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/lmia-canada-que-es-ofertas-falsas",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Qué es la LMIA y cómo evitar estafas de ofertas de trabajo en Canadá",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa Canadá"
        service="visa-trabajo-canada"
        title="LMIA en Canadá: qué es, quién la paga y cómo detectar ofertas falsas (2026)"
        dek="La LMIA es un permiso que el empleador canadiense pide al gobierno para contratar a un extranjero. La tramita y la paga el empleador, y la ley le prohíbe cobrártela. Si alguien te vende una LMIA o un puesto con visa, es una estafa."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-trabajo-canada#filtro"
        relatedLabel="Evaluar mi caso de trabajo en 3 preguntas"
        ctaHeading="¿Tienes una oferta en Canadá y quieres revisarla antes de pagar algo?"
        ctaText="Revisamos contigo la documentación de tu oferta y te ayudamos con la solicitud ante el IRCC si todo está en orden. No conseguimos empleo ni garantizamos la aprobación."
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
              <Link href="/blog/como-trabajar-en-canada-desde-peru" className="text-sm text-[#008F6B] hover:underline">
                → Cómo trabajar en Canadá desde Perú: rutas legales
              </Link>
            </li>
            <li>
              <Link href="/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar" className="text-sm text-[#008F6B] hover:underline">
                → Ofertas de trabajo en EE. UU.: cómo verificar si son reales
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
          Escribir a WhatsApp — Revisar mi oferta
        </WALink>
      </ArticleLayout>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "Ofertas de trabajo en EE. UU. falsas: cómo verificarlas (2026)",
  description:
    "Cómo saber si una oferta de trabajo con visa para Estados Unidos es real: verifica el número de recibo de USCIS, el registro H-2 del Departamento de Trabajo y las señales de estafa más comunes.",
  alternates: { canonical: "https://goviaje.uk/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar" },
  openGraph: {
    title: "Ofertas de trabajo en EE. UU. falsas: cómo verificarlas (2026)",
    description:
      "Cómo saber si una oferta de trabajo con visa para Estados Unidos es real: verifica el número de recibo de USCIS, el registro H-2 del Departamento de Trabajo y las señales de estafa más comunes.",
    url: "https://goviaje.uk/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20tengo%20una%20oferta%20de%20trabajo%20en%20EE.%20UU.%20y%20quiero%20que%20revisen%20si%20el%20tr%C3%A1mite%20es%20correcto.`;

const SECTIONS = [
  {
    heading: "Respuesta corta: cómo saber si la oferta es real",
    blocks: [
      {
        type: "list" as const,
        items: [
          "El empleador existe, tiene dirección y teléfono verificables en EE. UU. y te ofrece un contrato con puesto, salario y fechas.",
          "Te da el número de recibo de la petición I-129 y puedes consultarlo en el sistema oficial de estado de casos de USCIS.",
          "Si es un trabajo de temporada H-2A o H-2B, la oferta aparece en SeasonalJobs.dol.gov, el registro del Departamento de Trabajo.",
          "No te cobra por el puesto, por el reclutamiento ni por 'garantizar' la visa.",
        ],
      },
      { type: "p" as const, text: "Si alguno de estos puntos falla, detente antes de pagar o de entregar tus documentos originales." },
    ],
  },
  {
    heading: "Cómo verificar el número de recibo de USCIS",
    blocks: [
      { type: "p" as const, text: "Cuando un empleador presenta una petición I-129, USCIS emite un número de recibo de 13 caracteres: 3 letras (por ejemplo, EAC, WAC, LIN, SRC o IOE) seguidas de 10 números. Con ese número puedes consultar el estado del caso en el portal oficial de USCIS (egov.uscis.gov)." },
      {
        type: "list" as const,
        items: [
          "Si el supuesto empleador no te da un número de recibo, o te dice que 'es confidencial', no hay trámite real que puedas comprobar.",
          "Si el número no aparece o muestra un trámite que no corresponde a una petición de trabajador, desconfía.",
          "Cuando la petición se aprueba, el empleador recibe el aviso I-797. Pide una copia: la necesitarás para tu DS-160 y tu entrevista.",
        ],
      },
    ],
  },
  {
    heading: "Cómo verificar una oferta H-2A o H-2B",
    blocks: [
      { type: "p" as const, text: "En los programas de temporada, el empleador debe obtener una certificación laboral del Departamento de Trabajo antes de presentar la petición. Esas ofertas se publican en SeasonalJobs.dol.gov con el nombre del empleador, el estado, el puesto, el salario por hora y las fechas de trabajo." },
      { type: "p" as const, text: "Busca el nombre de la empresa y compara los datos con lo que te ofrecieron. Si el salario, las fechas o el puesto no coinciden, pregunta por escrito. Las reglas del programa H-2 prohíben que el empleador o sus reclutadores cobren al trabajador tarifas de reclutamiento." },
    ],
  },
  {
    heading: "8 señales de que es una estafa",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Te cobran por el puesto, por 'reservar el cupo' o por el reclutamiento.",
          "Te prometen la visa 'garantizada' o 'aprobada'. La visa la decide el oficial consular; nadie puede garantizarla, ni siquiera con una petición aprobada.",
          "Te piden pagar a una persona natural, por billetera digital o con criptomonedas.",
          "No hay contrato escrito, o el contrato no menciona empleador, salario ni ubicación.",
          "La comunicación es solo por WhatsApp o redes sociales, sin correo corporativo ni sitio web verificable.",
          "Te dicen que viajes con visa de turista y que 'allá te arreglan los papeles'.",
          "Te presionan con plazos de horas para pagar o perder el puesto.",
          "Te piden tu pasaporte original o contraseñas de tus cuentas.",
        ],
      },
      { type: "callout" as const, text: "Las tasas de la petición ante USCIS las paga el empleador. Lo único que paga normalmente el trabajador es la tasa de visa (USD 205) y, si corresponde, la Visa Integrity Fee al emitirse la visa, siempre directamente al Gobierno de EE. UU." },
    ],
  },
  {
    heading: "Qué hacer si ya pagaste o sospechas de una estafa",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Deja de pagar y guarda todas las pruebas: chats, comprobantes, contratos, nombres y números.",
          "Denuncia en tu país ante la policía o la fiscalía especializada en fraudes.",
          "Reporta el caso a las autoridades de EE. UU. siguiendo la guía oficial de USCIS para evitar estafas migratorias.",
          "No entregues más documentos personales a la misma persona o agencia.",
        ],
      },
    ],
  },
  {
    heading: "Cómo puede ayudarte una asesoría seria",
    blocks: [
      { type: "p" as const, text: "Una asesoría legítima no vende empleos. Lo que sí puede hacer es revisar contigo la documentación de una oferta real (contrato, número de recibo, aviso I-797), prepararte para el DS-160 y la entrevista, y advertirte si algo no cuadra antes de que pagues." },
      { type: "callout" as const, text: "GoViaje es una asesoría privada, no afiliada al Gobierno de EE. UU., al Departamento de Estado ni a ninguna embajada. No conseguimos admisiones ni empleo y no garantizamos aprobaciones: te orientamos y te ayudamos a preparar el DS-160, los documentos y la entrevista." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Es normal pagar a una agencia para conseguir trabajo en EE. UU. con visa H-2?",
    a: "No. Las reglas del programa H-2 prohíben que el empleador o sus agentes cobren al trabajador tarifas de reclutamiento. Si te piden dinero por el puesto, es una señal clara de alerta.",
  },
  {
    q: "¿Cómo consulto el estado de una petición I-129?",
    a: "Con el número de recibo de 13 caracteres que te dé el empleador, en el portal oficial de estado de casos de USCIS (egov.uscis.gov). Si el empleador no puede darte ese número, no hay trámite comprobable.",
  },
  {
    q: "¿Una petición aprobada garantiza la visa?",
    a: "No. Con el aviso I-797 puedes solicitar la visa, pero la decisión final la toma el oficial consular en la entrevista, que verifica tu experiencia, tus documentos y tu elegibilidad.",
  },
  {
    q: "Me ofrecen trabajar en EE. UU. con visa de turista, ¿es legal?",
    a: "No. Trabajar con visa B1/B2 es ilegal y puede costarte la visa y futuras solicitudes. Desconfía de cualquier oferta que te proponga esa ruta.",
  },
  {
    q: "¿GoViaje puede revisar si mi oferta es real?",
    a: "Podemos revisar contigo la documentación y el estado de la petición, y prepararte para el DS-160 y la entrevista. No conseguimos empleo, no representamos a empleadores y no garantizamos la aprobación.",
  },
];

export default function OfertasTrabajoEstadosUnidosFalsasComoVerificar() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Ofertas de trabajo falsas en EE. UU.", item: "https://goviaje.uk/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar" },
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
    headline: "Ofertas de trabajo en Estados Unidos: cómo verificar si son reales (2026)",
    description: "Cómo saber si una oferta de trabajo con visa para Estados Unidos es real: verifica el número de recibo de USCIS, el registro H-2 del Departamento de Trabajo y las señales de estafa más comunes.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Cómo detectar estafas de ofertas de empleo con visa de trabajo para Estados Unidos",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa USA"
        service="visa-trabajo-usa"
        title="Ofertas de trabajo en Estados Unidos: cómo verificar si son reales (2026)"
        dek="Una oferta real de trabajo en EE. UU. se puede verificar: tiene un empleador identificable, un número de recibo de USCIS y, en los trabajos de temporada, un registro público del Departamento de Trabajo. Si te piden dinero por el puesto o por 'asegurar' la visa, es casi seguro una estafa."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-trabajo-usa#filtro"
        relatedLabel="Evaluar mi caso de trabajo en 3 preguntas"
        ctaHeading="¿Tienes una oferta y no sabes si es real?"
        ctaText="Revisamos contigo la documentación de tu oferta y el estado de la petición antes de que pagues algo o renuncies a tu empleo. No conseguimos empleo ni garantizamos la aprobación."
      >
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm">
          <p className="font-semibold text-[#0B1F3A]">Fuentes oficiales</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <a href="https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Travel.state.gov: Visas de trabajo temporal
              </a>
            </li>
            <li>
              <a href="https://www.uscis.gov/working-in-the-united-states/temporary-workers" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → USCIS: Trabajadores temporales (H, L, O, TN)
              </a>
            </li>
            <li>
              <a href="https://egov.uscis.gov/" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → USCIS: Consulta del estado de un caso con número de recibo
              </a>
            </li>
            <li>
              <a href="https://seasonaljobs.dol.gov/" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → Departamento de Trabajo: ofertas H-2A y H-2B registradas (SeasonalJobs.dol.gov)
              </a>
            </li>
            <li>
              <a href="https://www.uscis.gov/avoid-scams" target="_blank" rel="noopener noreferrer" className="text-[#008F6B] hover:underline">
                → USCIS: Evite estafas migratorias
              </a>
            </li>
          </ul>
          <p className="mt-2 text-slate-500">Verificado: diciembre 2026. Las tasas y reglas pueden cambiar; confirma siempre en la fuente oficial antes de pagar.</p>
        </div>
        <nav className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
          <p className="text-sm font-semibold text-[#0B1F3A]">Sigue leyendo</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/visa-trabajo-usa" className="text-sm text-[#008F6B] hover:underline">
                → Visa de trabajo para EE. UU.: categorías y asesoría
              </Link>
            </li>
            <li>
              <Link href="/blog/como-trabajar-legalmente-en-estados-unidos" className="text-sm text-[#008F6B] hover:underline">
                → Cómo trabajar legalmente en Estados Unidos desde Latinoamérica
              </Link>
            </li>
            <li>
              <Link href="/blog/lmia-canada-que-es-ofertas-falsas" className="text-sm text-[#008F6B] hover:underline">
                → LMIA: cómo verificar una oferta de trabajo en Canadá
              </Link>
            </li>
          </ul>
        </nav>
        <WALink
          href={WA_URL}
          cta_position="middle"
          service="visa-trabajo-usa"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1fb855]"
        >
          Escribir a WhatsApp — Revisar mi oferta
        </WALink>
      </ArticleLayout>
    </>
  );
}

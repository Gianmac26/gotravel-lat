import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "Cómo trabajar legalmente en Estados Unidos desde Latinoamérica (2026)",
  description:
    "Las rutas reales para trabajar en EE. UU.: H-1B, H-2A, H-2B, L-1, O-1 y TN. Quién inicia el trámite, cuánto cuesta y qué puedes hacer tú desde Perú, Colombia, Ecuador o México.",
  alternates: { canonical: "https://goviaje.uk/blog/como-trabajar-legalmente-en-estados-unidos" },
  openGraph: {
    title: "Cómo trabajar legalmente en Estados Unidos desde Latinoamérica (2026)",
    description:
      "Las rutas reales para trabajar en EE. UU.: H-1B, H-2A, H-2B, L-1, O-1 y TN. Quién inicia el trámite, cuánto cuesta y qué puedes hacer tú desde Perú, Colombia, Ecuador o México.",
    url: "https://goviaje.uk/blog/como-trabajar-legalmente-en-estados-unidos",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20ya%20tengo%20una%20oferta%20de%20empleo%20en%20EE.%20UU.%20y%20quiero%20orientaci%C3%B3n%20para%20la%20visa%20de%20trabajo.`;

const SECTIONS = [
  {
    heading: "Respuesta corta: ¿se puede trabajar en EE. UU. sin oferta de empleo?",
    blocks: [
      { type: "p" as const, text: "En la práctica, no. Las visas de trabajo temporal (H-1B, H-2A, H-2B, L-1 y O-1) requieren que un empleador o patrocinador en EE. UU. presente primero una petición ante USCIS con el formulario I-129. Solo cuando USCIS la aprueba y emite el aviso I-797, tú puedes llenar el DS-160 y pedir la entrevista consular." },
      { type: "p" as const, text: "El trabajador no puede iniciar el trámite por su cuenta. Por eso, el primer paso real no es buscar una visa, sino un empleador dispuesto a patrocinarte." },
      { type: "callout" as const, text: "Con visa de turista B1/B2 no se puede trabajar en EE. UU. Viajar como turista con la intención de trabajar puede considerarse una falsa declaración y afectar todas tus solicitudes futuras." },
    ],
  },
  {
    heading: "Las rutas oficiales, una por una",
    blocks: [
      {
        type: "list" as const,
        items: [
          "H-1B (profesionales): para ocupaciones especializadas que exigen título universitario o equivalente. Tiene un cupo anual y el empleador debe registrarte en una selección (lotería). Desde septiembre de 2025, las nuevas peticiones para trabajadores que están fuera de EE. UU. requieren un pago de USD 100,000 a cargo del empleador, por lo que pocas empresas patrocinan H-1B desde el extranjero.",
          "H-2A (agrícola temporal): trabajo agrícola de temporada. El empleador obtiene una certificación laboral del Departamento de Trabajo y presenta la petición. No tiene tope anual.",
          "H-2B (no agrícola temporal): hotelería, paisajismo, construcción, procesamiento de alimentos y otros trabajos de temporada. Requiere certificación laboral y tiene un cupo anual.",
          "L-1 (traslado dentro de una empresa): para quienes trabajaron al menos 1 año continuo, en los últimos 3, en una empresa con filial o matriz en EE. UU.",
          "O-1 (habilidades extraordinarias): para personas con logros sobresalientes y acreditados en ciencias, artes, negocios, educación o deporte.",
          "TN (tratado T-MEC): solo para ciudadanos de México y Canadá en profesiones de una lista. No tiene lotería, pero requiere una oferta de empleo.",
        ],
      },
    ],
  },
  {
    heading: "¿Qué ruta es realista para tu perfil?",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Profesional con título y experiencia en un área demandada: H-1B, aunque hoy es difícil desde el extranjero por la lotería y el nuevo pago del empleador.",
          "Trabajador sin título universitario: H-2A o H-2B, a través de empleadores que reclutan de forma legítima en tu país. Perú, Colombia, Ecuador y México han figurado en la lista oficial de países elegibles para H-2; confirma la lista vigente antes de iniciar.",
          "Empleado de una multinacional: L-1, si tu empresa tiene presencia en EE. UU. y quiere trasladarte.",
          "Profesional mexicano: TN, si tu profesión está en la lista del T-MEC.",
          "Trayectoria destacada y premiada: O-1, con un patrocinador o agente en EE. UU.",
        ],
      },
    ],
  },
  {
    heading: "El proceso, paso a paso",
    blocks: [
      {
        type: "list" as const,
        items: [
          "1. Consigues una oferta formal de una empresa en EE. UU. dispuesta a patrocinarte.",
          "2. Según la categoría, el empleador obtiene la certificación laboral (H-2A, H-2B) o la aprobación de condiciones laborales (H-1B) del Departamento de Trabajo.",
          "3. El empleador presenta la petición I-129 ante USCIS y te comparte el número de recibo.",
          "4. USCIS aprueba la petición y emite el aviso I-797.",
          "5. Tú llenas el DS-160, pagas la tasa de USD 205 y agendas la entrevista en tu país.",
          "6. En la entrevista, el oficial verifica que tu experiencia, el empleo y tus documentos coincidan con la petición aprobada.",
        ],
      },
    ],
  },
  {
    heading: "¿Cuánto cuesta? Qué paga el trabajador y qué paga el empleador",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Tasa de solicitud de visa para categorías basadas en petición (H, L, O): USD 205, la paga el trabajador.",
          "Visa Integrity Fee: USD 250, se cobra solo si la visa es emitida, según las instrucciones del consulado.",
          "Las tasas de la petición ante USCIS y de la certificación laboral las paga el empleador.",
          "En el programa H-2 está prohibido cobrar al trabajador tarifas de reclutamiento. Si alguien te pide dinero por un puesto, es una señal de alerta.",
        ],
      },
    ],
  },
  {
    heading: "Dónde buscar empleadores legítimos",
    blocks: [
      { type: "p" as const, text: "Para trabajos de temporada H-2A y H-2B, el Departamento de Trabajo publica las ofertas con certificación en SeasonalJobs.dol.gov, con el nombre del empleador, el puesto, el salario y las fechas. Si una 'agencia' te ofrece un puesto que no aparece en ningún registro oficial, desconfía." },
      { type: "p" as const, text: "Para H-1B, L-1 y O-1, la oferta suele venir de procesos de selección de la propia empresa, de tu empleador actual (L-1) o de tu red profesional. Ninguna asesoría seria vende ofertas de empleo." },
      { type: "callout" as const, text: "GoViaje no consigue empleo, no vende ofertas de trabajo y no presenta peticiones ante USCIS. Cuando tu empleador ya inició la petición, te ayudamos con el DS-160, la revisión documental y la entrevista." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Puedo ir a EE. UU. como turista y buscar trabajo allá?",
    a: "No es recomendable. Con visa B1/B2 no puedes trabajar, y declarar un viaje de turismo con la intención de trabajar puede considerarse una falsa declaración, con consecuencias para futuras solicitudes.",
  },
  {
    q: "¿Cuánto demora una visa de trabajo para EE. UU.?",
    a: "Depende de la categoría. La H-1B sigue un calendario anual (registro en marzo e inicio de labores desde octubre). Las H-2 dependen de la temporada del empleador y de la certificación laboral. Después, la entrevista depende de la disponibilidad de citas en tu consulado.",
  },
  {
    q: "¿Existe una lotería de visas de trabajo para latinoamericanos?",
    a: "La selección de la H-1B funciona como una lotería, pero la inscripción la hace el empleador, no el trabajador. La Lotería de Visas de Diversidad es otro programa: otorga residencia permanente, no una visa de trabajo, y la lista de países elegibles cambia cada año. Confírmala en travel.state.gov.",
  },
  {
    q: "¿Puedo llevar a mi familia con una visa de trabajo?",
    a: "Sí, en la mayoría de categorías tu cónyuge e hijos menores de 21 años pueden acompañarte como dependientes (por ejemplo, H-4 o L-2). Sus permisos para trabajar dependen de la categoría.",
  },
  {
    q: "¿GoViaje me consigue trabajo en Estados Unidos?",
    a: "No. No conseguimos empleo ni vendemos ofertas. Te explicamos las rutas oficiales y, si ya tienes una petición en curso, te ayudamos con el DS-160, los documentos y la entrevista.",
  },
];

export default function ComoTrabajarLegalmenteEnEstadosUnidos() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Cómo trabajar legalmente en EE. UU.", item: "https://goviaje.uk/blog/como-trabajar-legalmente-en-estados-unidos" },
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
    headline: "Cómo trabajar legalmente en Estados Unidos desde Latinoamérica (2026)",
    description: "Las rutas reales para trabajar en EE. UU.: H-1B, H-2A, H-2B, L-1, O-1 y TN. Quién inicia el trámite, cuánto cuesta y qué puedes hacer tú desde Perú, Colombia, Ecuador o México.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/como-trabajar-legalmente-en-estados-unidos",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Visas de trabajo temporal de Estados Unidos para latinoamericanos: H-1B, H-2A, H-2B, L-1, O-1 y TN",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa USA"
        service="visa-trabajo-usa"
        title="Cómo trabajar legalmente en Estados Unidos desde Latinoamérica (2026)"
        dek="Para trabajar legalmente en EE. UU. casi siempre necesitas un empleador estadounidense que presente una petición por ti ante USCIS. Sin ese paso no existe visa de trabajo. Te explicamos cada ruta oficial, quién la inicia y qué parte del trámite te toca a ti."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-trabajo-usa#filtro"
        relatedLabel="Evaluar mi caso de trabajo en 3 preguntas"
        ctaHeading="¿Ya tienes una oferta de empleo en Estados Unidos?"
        ctaText="Si tu empleador ya inició la petición, te ayudamos con el DS-160, la revisión documental y la preparación de la entrevista. No conseguimos empleo ni garantizamos la aprobación."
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
              <Link href="/blog/ofertas-trabajo-estados-unidos-falsas-como-verificar" className="text-sm text-[#008F6B] hover:underline">
                → Ofertas de trabajo en EE. UU.: cómo detectar si son falsas
              </Link>
            </li>
            <li>
              <Link href="/blog/como-llenar-ds160-paso-a-paso" className="text-sm text-[#008F6B] hover:underline">
                → Cómo llenar el DS-160 paso a paso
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
          Escribir a WhatsApp — Ya tengo oferta de empleo
        </WALink>
      </ArticleLayout>
    </>
  );
}

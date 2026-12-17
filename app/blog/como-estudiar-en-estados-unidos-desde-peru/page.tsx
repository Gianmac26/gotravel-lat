import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "Cómo estudiar en Estados Unidos desde Perú: guía 2026",
  description:
    "Paso a paso para estudiar en EE. UU.: elegir una escuela certificada por SEVP, conseguir el I-20, demostrar fondos y tramitar la visa F-1. Cronograma y costos oficiales 2026.",
  alternates: { canonical: "https://goviaje.uk/blog/como-estudiar-en-estados-unidos-desde-peru" },
  openGraph: {
    title: "Cómo estudiar en Estados Unidos desde Perú: guía 2026",
    description:
      "Paso a paso para estudiar en EE. UU.: elegir una escuela certificada por SEVP, conseguir el I-20, demostrar fondos y tramitar la visa F-1. Cronograma y costos oficiales 2026.",
    url: "https://goviaje.uk/blog/como-estudiar-en-estados-unidos-desde-peru",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20quiero%20estudiar%20en%20Estados%20Unidos%20y%20necesito%20orientaci%C3%B3n%20para%20la%20visa%20F-1.`;

const SECTIONS = [
  {
    heading: "Respuesta corta: ¿qué necesitas para estudiar en EE. UU.?",
    blocks: [
      { type: "p" as const, text: "Necesitas cuatro cosas, en este orden: (1) la admisión en una escuela certificada por el programa SEVP del Departamento de Seguridad Nacional, (2) el formulario I-20 que esa escuela te emite, (3) el pago de la tarifa SEVIS I-901 y (4) la visa F-1, que se obtiene llenando el DS-160 y aprobando una entrevista consular." },
      { type: "p" as const, text: "La visa no se pide antes de tener escuela. Primero consigues la admisión y el I-20; sin ese documento no puedes llenar el DS-160 de estudiante ni agendar la entrevista." },
      { type: "callout" as const, text: "Importante: la admisión la gestiona cada estudiante directamente con la escuela. Ninguna asesoría puede 'conseguirte' un cupo ni asegurar que te aprueben la visa." },
    ],
  },
  {
    heading: "Paso 1: elige qué estudiar y dónde (F-1, M-1 o J-1)",
    blocks: [
      { type: "p" as const, text: "El tipo de visa lo define el programa, no tu preferencia. Antes de buscar escuelas, ten claro qué quieres estudiar y por qué eso tiene sentido para tu carrera." },
      {
        type: "list" as const,
        items: [
          "F-1: estudios académicos. Universidad, community college, maestría, doctorado o inglés intensivo de más de 18 horas por semana.",
          "M-1: formación técnica o vocacional, como aviación, cocina o mecánica.",
          "J-1: programas de intercambio aprobados por el Departamento de Estado (au pair, prácticas, investigación). Usa el formulario DS-2019 en lugar del I-20.",
          "Cursos recreativos cortos que no otorgan créditos pueden hacerse con visa de turista B1/B2. Un curso de inglés de más de 18 horas semanales ya exige visa F-1.",
        ],
      },
      { type: "p" as const, text: "Para verificar que una escuela puede recibir estudiantes internacionales, búscala en el buscador oficial de Study in the States (DHS). Si no está certificada por SEVP, no puede emitirte un I-20." },
    ],
  },
  {
    heading: "Paso 2: postula y consigue tu I-20",
    blocks: [
      { type: "p" as const, text: "Cada escuela tiene sus propios requisitos de admisión: certificados de notas, títulos, exámenes de idioma (TOEFL, IELTS o Duolingo English Test, según la escuela) y, en algunos casos, SAT o GRE. Las universidades suelen pedir postular entre 9 y 12 meses antes del inicio de clases." },
      { type: "p" as const, text: "Cuando te admiten, la escuela te pide demostrar que puedes pagar al menos el primer año (matrícula y manutención). Con eso emite el I-20, que indica tu programa, las fechas y el costo estimado. Ese costo es la referencia de fondos que verá el oficial consular." },
      { type: "p" as const, text: "La red EducationUSA del Departamento de Estado ofrece orientación oficial y gratuita para elegir y postular, con centros en Perú, Colombia, Ecuador y México." },
    ],
  },
  {
    heading: "Paso 3: demuestra que puedes pagar tus estudios",
    blocks: [
      { type: "p" as const, text: "No hay un monto único: debes cubrir lo que indica tu I-20, con fondos propios, de un patrocinador (normalmente padres), de una beca o de un préstamo educativo. Más que el saldo, importa que el origen del dinero sea claro y coherente con los ingresos de quien paga." },
      {
        type: "list" as const,
        items: [
          "Extractos bancarios con historial de varios meses, no solo un saldo reciente.",
          "Carta de patrocinio y pruebas de ingresos del patrocinador (boletas, declaración de impuestos, constancias de negocio).",
          "Carta de beca o de aprobación de préstamo, si aplica.",
          "Evita depósitos grandes de último momento sin explicación: generan más dudas que confianza.",
        ],
      },
    ],
  },
  {
    heading: "Paso 4: tarifa SEVIS, DS-160 y entrevista",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Paga la tarifa SEVIS I-901 (USD 350 para F-1) en el sitio oficial FMJfee.com con los datos de tu I-20 y guarda el comprobante.",
          "Llena el DS-160. Cada respuesta debe coincidir con tu I-20, tus documentos y lo que dirás en la entrevista.",
          "Paga la tasa de visa (USD 185) y agenda la entrevista en el consulado de tu país de nacionalidad o residencia.",
          "Asiste a la entrevista con tu pasaporte, I-20, comprobante SEVIS, confirmación del DS-160 y pruebas de fondos y vínculos.",
        ],
      },
      { type: "p" as const, text: "La visa F-1 puede emitirse hasta 365 días antes del inicio de tu programa, pero solo puedes ingresar a EE. UU. hasta 30 días antes de la fecha de inicio que figura en tu I-20." },
    ],
  },
  {
    heading: "¿Cuánto cuesta el trámite? (tasas oficiales 2026)",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Tarifa SEVIS I-901 (F-1): USD 350.",
          "Tasa de solicitud de visa (MRV): USD 185.",
          "Visa Integrity Fee: USD 250. Se cobra solo si la visa es emitida y su aplicación depende de las instrucciones de cada consulado.",
          "La matrícula, el seguro médico de la escuela, los exámenes de idioma y los pasajes van aparte.",
        ],
      },
      { type: "callout" as const, text: "Estas tasas van directamente al Gobierno de EE. UU. Verifica el monto vigente en travel.state.gov y fmjfee.com antes de pagar." },
    ],
  },
  {
    heading: "Cronograma recomendado",
    blocks: [
      {
        type: "list" as const,
        items: [
          "12 a 9 meses antes: define programa, presupuesto y lista de escuelas certificadas.",
          "9 a 6 meses antes: exámenes de idioma y postulaciones.",
          "6 a 4 meses antes: admisión, prueba de fondos e I-20.",
          "4 a 2 meses antes: SEVIS, DS-160, pago de la tasa y entrevista. Los tiempos de espera para citas varían; revísalos apenas tengas el I-20.",
          "Hasta 30 días antes del inicio: viaje.",
        ],
      },
    ],
  },
  {
    heading: "Errores que más complican una visa F-1",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Elegir un programa que no conecta con tu carrera o tu trabajo actual.",
          "No poder explicar por qué esa escuela y por qué en EE. UU.",
          "Fondos sin historial o un patrocinador sin ingresos comprobables.",
          "Decir que no sabes qué harás al terminar: el oficial evalúa que tengas razones para volver.",
          "Diferencias entre el DS-160, el I-20, tus documentos y tus redes sociales, que desde 2025 se piden configurar como públicas para estudiantes.",
        ],
      },
      { type: "callout" as const, text: "GoViaje es una asesoría privada, no afiliada al Gobierno de EE. UU., al Departamento de Estado ni a ninguna embajada. No conseguimos admisiones ni empleo y no garantizamos aprobaciones: te orientamos y te ayudamos a preparar el DS-160, los documentos y la entrevista." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Puedo trabajar mientras estudio en EE. UU. con visa F-1?",
    a: "Con límites. Durante el periodo de clases puedes trabajar dentro del campus hasta 20 horas semanales. El trabajo fuera del campus solo se permite con autorizaciones específicas como CPT u OPT, ligadas a tu carrera. Estudiar no debe plantearse como una forma de ir a trabajar.",
  },
  {
    q: "¿Puedo estudiar inglés en EE. UU. con visa de turista?",
    a: "Solo cursos recreativos breves que no otorgan créditos. Si el curso de inglés tiene más de 18 horas por semana, necesitas visa F-1.",
  },
  {
    q: "¿Cuánto dinero necesito para estudiar en EE. UU.?",
    a: "No hay un monto oficial único. Debes demostrar que puedes cubrir el costo estimado que figura en tu I-20 (matrícula, manutención y otros gastos), al menos para el primer año, con un origen de fondos claro.",
  },
  {
    q: "¿Puedo llevar a mi familia?",
    a: "Sí, tu cónyuge e hijos pueden acompañarte con visa F-2. El titular de una F-2 no puede trabajar en EE. UU. y debes demostrar fondos adicionales para tus dependientes.",
  },
  {
    q: "¿GoViaje me consigue la admisión en una universidad?",
    a: "No. La admisión y el I-20 los gestiona el estudiante directamente con la escuela. Te orientamos para elegir una escuela certificada y postular, y te ayudamos con el DS-160, la revisión documental y la preparación de la entrevista. No garantizamos la aprobación.",
  },
];

export default function ComoEstudiarEnEstadosUnidosDesdePeru() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Cómo estudiar en EE. UU. desde Perú", item: "https://goviaje.uk/blog/como-estudiar-en-estados-unidos-desde-peru" },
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
    headline: "Cómo estudiar en Estados Unidos desde Perú: guía paso a paso (2026)",
    description: "Paso a paso para estudiar en EE. UU.: elegir una escuela certificada por SEVP, conseguir el I-20, demostrar fondos y tramitar la visa F-1. Cronograma y costos oficiales 2026.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/como-estudiar-en-estados-unidos-desde-peru",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Cómo estudiar en Estados Unidos con visa de estudiante F-1 desde Latinoamérica",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa USA"
        service="visa-estudiante-usa"
        title="Cómo estudiar en Estados Unidos desde Perú: guía paso a paso (2026)"
        dek="Para estudiar en EE. UU. necesitas primero la admisión de una escuela certificada por SEVP, que te emite el I-20; recién después pagas la tarifa SEVIS, llenas el DS-160 y vas a la entrevista F-1. Aquí tienes el orden correcto, los plazos y los costos oficiales."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-estudiante-usa#filtro"
        relatedLabel="Evaluar mi caso F-1 en 3 preguntas"
        ctaHeading="¿Estás pensando en estudiar en Estados Unidos?"
        ctaText="Antes de pagar una matrícula, revisa si tu perfil, tus fondos y tu plan de estudios tienen sentido para el oficial consular. Te orientamos para postular y te ayudamos con el DS-160 y la entrevista."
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
              <Link href="/blog/preguntas-entrevista-visa-estudiante-f1" className="text-sm text-[#008F6B] hover:underline">
                → Preguntas en la entrevista de visa F-1 y cómo responderlas
              </Link>
            </li>
            <li>
              <Link href="/blog/solvencia-economica-visa-americana" className="text-sm text-[#008F6B] hover:underline">
                → Solvencia económica para la visa americana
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
          Escribir a WhatsApp — Quiero estudiar en EE. UU.
        </WALink>
      </ArticleLayout>
    </>
  );
}

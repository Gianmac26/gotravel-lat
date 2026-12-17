import type { Metadata } from "next";
import Link from "next/link";
import ArticleLayout from "../../components/ArticleLayout";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
export const metadata: Metadata = {
  title: "¿Cuánto dinero necesito para estudiar en Canadá? (2026)",
  description:
    "Desde el 1 de septiembre de 2026 el IRCC pide CAD 23,448 de manutención más matrícula y transporte. Cómo calcular tu monto, qué documentos sirven y qué errores causan rechazos.",
  alternates: { canonical: "https://goviaje.uk/blog/cuanto-dinero-necesito-estudiar-en-canada" },
  openGraph: {
    title: "¿Cuánto dinero necesito para estudiar en Canadá? (2026)",
    description:
      "Desde el 1 de septiembre de 2026 el IRCC pide CAD 23,448 de manutención más matrícula y transporte. Cómo calcular tu monto, qué documentos sirven y qué errores causan rechazos.",
    url: "https://goviaje.uk/blog/cuanto-dinero-necesito-estudiar-en-canada",
    type: "article",
  },
};

const WA_URL =
  `${EMPRESA.whatsappHref}?text=Hola%20GoViaje%2C%20quiero%20estudiar%20en%20Canad%C3%A1%20y%20necesito%20orientaci%C3%B3n%20sobre%20la%20prueba%20de%20fondos.`;

const SECTIONS = [
  {
    heading: "Respuesta corta: la fórmula del IRCC",
    blocks: [
      { type: "p" as const, text: "El monto mínimo que debes demostrar es: matrícula del primer año + manutención + transporte de ida y vuelta. La manutención la fija el IRCC y se actualiza cada año." },
      {
        type: "list" as const,
        items: [
          "Fuera de Quebec (solicitudes desde el 1 de septiembre de 2026): CAD 23,448 para el estudiante solo. Si viajas con familia, el monto total depende del número de personas, incluido tú: 2 personas CAD 29,192; 3 personas CAD 35,888; 4 personas CAD 43,572; 5 personas CAD 49,419; 6 personas CAD 55,736; 7 personas CAD 62,054, y CAD 6,318 por cada persona adicional a partir de la octava.",
          "Quebec: el monto lo fija el gobierno provincial (CAD 24,617 para una persona). Si viajas con familia, revisa la tabla por tamaño de familia en el sitio oficial de Quebec.",
          "La matrícula figura en tu carta de aceptación. Si ya la pagaste, adjunta el recibo y ese monto se descuenta.",
          "El transporte se suma aparte. Calcúlalo con una cotización real de pasajes.",
        ],
      },
      { type: "callout" as const, text: "Ejemplo: un estudiante sin familia, fuera de Quebec, con matrícula de CAD 18,000 y pasajes estimados en CAD 1,500 debe demostrar al menos CAD 42,948 (18,000 + 23,448 + 1,500)." },
    ],
  },
  {
    heading: "Qué documentos acepta el IRCC como prueba de fondos",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Extractos bancarios de los últimos 4 a 6 meses, a tu nombre o al de tu patrocinador.",
          "Certificado de inversión garantizada (GIC) de un banco canadiense participante. Es opcional, pero muestra los fondos de manutención de forma clara.",
          "Recibo de pago de la matrícula y del alojamiento, si ya los pagaste.",
          "Carta de préstamo educativo de una entidad financiera.",
          "Carta de beca o de financiamiento de la institución o de un programa educativo.",
          "Carta de patrocinio de la persona que te apoyará, con pruebas de sus ingresos y del vínculo contigo.",
        ],
      },
    ],
  },
  {
    heading: "El saldo no basta: el origen del dinero importa",
    blocks: [
      { type: "p" as const, text: "El oficial del IRCC no solo mira cuánto dinero hay, sino de dónde viene y si es coherente con la situación de quien paga. Un saldo alto que apareció de golpe la semana anterior a la solicitud suele generar más dudas que confianza." },
      {
        type: "list" as const,
        items: [
          "Muestra historial: movimientos regulares durante varios meses.",
          "Explica los depósitos grandes: venta de un bien, liquidación laboral, préstamo o ahorro acumulado, con su documento de respaldo.",
          "Si te patrocinan tus padres, adjunta sus boletas, constancias de trabajo o del negocio, y su declaración de impuestos.",
          "Que los ingresos del patrocinador sean suficientes para mantener a su propia familia y, además, apoyarte.",
        ],
      },
    ],
  },
  {
    heading: "Otros costos que debes prever (y que no son fondos)",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Tasa del permiso de estudio: CAD 150.",
          "Biométricos: CAD 85, si no los tienes vigentes (valen 10 años).",
          "Examen médico, si el IRCC te lo pide según tu país y tu programa.",
          "Seguro médico estudiantil, según la provincia o la institución.",
          "Carta de atestación provincial (PAL/TAL): la gestiona la institución y la mayoría de solicitantes la necesita.",
        ],
      },
      { type: "p" as const, text: "Estas tasas van directamente al Gobierno de Canadá y no incluyen la matrícula ni honorarios de asesoría." },
    ],
  },
  {
    heading: "¿Puedo trabajar en Canadá para cubrir mis gastos?",
    blocks: [
      { type: "p" as const, text: "Si tu permiso lo autoriza, puedes trabajar fuera del campus hasta 24 horas por semana durante el periodo de clases y a tiempo completo en las vacaciones programadas. Pero el IRCC exige demostrar los fondos antes de viajar: los ingresos futuros por trabajo no cuentan como prueba de solvencia." },
      { type: "p" as const, text: "Plantear el estudio como una forma de ir a trabajar es uno de los motivos más comunes de rechazo." },
    ],
  },
  {
    heading: "Errores frecuentes con la prueba de fondos",
    blocks: [
      {
        type: "list" as const,
        items: [
          "Presentar exactamente el monto mínimo sin margen: el oficial valora que tengas un colchón razonable.",
          "Usar fondos de terceros sin explicar el vínculo ni el origen.",
          "Depósitos de último momento sin documento que los respalde.",
          "Patrocinadores con ingresos que no alcanzan para cubrir sus propios gastos y los tuyos.",
          "Olvidar usar el monto por tamaño de familia si viajan contigo tu pareja o tus hijos.",
        ],
      },
      { type: "callout" as const, text: "GoViaje es una asesoría privada, no afiliada al Gobierno de Canadá, al IRCC ni a ninguna embajada. No conseguimos admisiones ni empleo y no garantizamos aprobaciones: te orientamos y te ayudamos a preparar la solicitud y la documentación." },
    ],
  },
];

const FAQS = [
  {
    q: "¿Cuánto dinero necesito para estudiar en Canadá en 2026?",
    a: "Fuera de Quebec, para solicitudes desde el 1 de septiembre de 2026: la matrícula del primer año, más CAD 23,448 de manutención y el costo del transporte. Si viajas con familia, la manutención total sube según el número de personas (por ejemplo, CAD 29,192 para 2 personas y CAD 43,572 para 4). En Quebec el monto lo fija la provincia: CAD 24,617 para una persona.",
  },
  {
    q: "¿Es obligatorio el GIC para estudiar en Canadá?",
    a: "No es un requisito general. El GIC es una de las formas aceptadas de probar fondos, junto con extractos bancarios, préstamos, becas y cartas de patrocinio. Puede dar claridad a tu expediente, pero no es un requisito general.",
  },
  {
    q: "¿Mis padres pueden ser mis patrocinadores?",
    a: "Sí. Adjunta una carta de patrocinio, pruebas de sus ingresos (boletas, constancias de trabajo o del negocio, declaración de impuestos) y extractos con historial. El oficial evaluará que puedan apoyarte sin descuidar sus propios gastos.",
  },
  {
    q: "¿Si pago la matrícula por adelantado necesito menos fondos?",
    a: "Sí. Si adjuntas el recibo del pago de la matrícula del primer año, ese monto ya no forma parte de lo que debes demostrar. Aun así, debes cubrir la manutención y el transporte.",
  },
  {
    q: "¿GoViaje me presta dinero o me consigue la admisión?",
    a: "No. No prestamos dinero ni conseguimos admisiones. Te orientamos para postular a una institución designada y te ayudamos a presentar tus fondos de forma clara y coherente en la solicitud.",
  },
];

export default function CuantoDineroNecesitoEstudiarEnCanada() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://goviaje.uk/blog" },
      { "@type": "ListItem", position: 3, name: "Cuánto dinero necesito para estudiar en Canadá", item: "https://goviaje.uk/blog/cuanto-dinero-necesito-estudiar-en-canada" },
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
    headline: "¿Cuánto dinero necesito para estudiar en Canadá? Guía de fondos 2026",
    description: "Desde el 1 de septiembre de 2026 el IRCC pide CAD 23,448 de manutención más matrícula y transporte. Cómo calcular tu monto, qué documentos sirven y qué errores causan rechazos.",
    inLanguage: "es",
    mainEntityOfPage: "https://goviaje.uk/blog/cuanto-dinero-necesito-estudiar-en-canada",
    author: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    publisher: { "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    about: "Prueba de fondos para el permiso de estudio de Canadá",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <ArticleLayout
        tag="Visa Canadá"
        service="visa-estudiante-canada"
        title="¿Cuánto dinero necesito para estudiar en Canadá? Guía de fondos 2026"
        dek="Para un permiso de estudio fuera de Quebec debes demostrar la matrícula del primer año, más CAD 23,448 de manutención (solicitudes desde el 1 de septiembre de 2026) y el costo del transporte. Te explicamos cómo calcular tu monto y qué pruebas de fondos acepta el IRCC."
        updated="diciembre de 2026"
        sections={SECTIONS}
        faqs={FAQS}
        relatedHref="/visa-estudiante-canada#filtro"
        relatedLabel="Evaluar mi caso de estudios en 3 preguntas"
        ctaHeading="¿Quieres saber si tus fondos alcanzan para estudiar en Canadá?"
        ctaText="Revisamos tu presupuesto, el origen del dinero y cómo presentarlo antes de que pagues la matrícula. No conseguimos admisiones ni garantizamos la aprobación."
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
              <Link href="/blog/carta-explicacion-permiso-estudio-canada" className="text-sm text-[#008F6B] hover:underline">
                → Carta de explicación para el permiso de estudio: cómo escribirla
              </Link>
            </li>
            <li>
              <Link href="/blog/cuanto-dinero-necesito-visa-canadiense" className="text-sm text-[#008F6B] hover:underline">
                → ¿Cuánto dinero necesito para la visa canadiense de turismo?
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
          Escribir a WhatsApp — Revisar mis fondos
        </WALink>
      </ArticleLayout>
    </>
  );
}

import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import AvisoNoAfiliacion from "../components/AvisoNoAfiliacion";
import GuideCards from "../components/GuideCards";
import FiltroViabilidad from "../components/landing/FiltroViabilidad";
import {
  wa,
  Eyebrow,
  BtnAnchor,
  BtnWA,
  PlanCard,
  FaqList,
  StickyMobileBar,
  JsonLd,
  SourceLink,
  CheckIcon,
  XIcon,
  ArrowIcon,
  type LandingPlan,
} from "../components/landing/LandingUI";
import { WA_MENSAJES } from "../lib/wa-mensajes";
import { PRECIOS_ESTUDIANTE } from "../lib/precios-estudio-trabajo";

const SERVICE = "visa-estudiante" as const;
const URL = "https://goviaje.uk/visa-estudiante";
const ACTUALIZADO = "diciembre de 2026";

const WA_GENERAL = wa(WA_MENSAJES.estudiante);
const WA_BASICO = wa("Hola GoViaje, quiero contratar el servicio Básico para visa de estudiante.");
const WA_ESTANDAR = wa("Hola GoViaje, quiero contratar el servicio Estándar para visa de estudiante.");
const WA_PREMIUM = wa("Hola GoViaje, quiero contratar el servicio Premium para visa de estudiante.");

const FUENTES = {
  canada: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html",
  canadaFondos:
    "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html",
  usa: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
  sevis: "https://www.fmjfee.com/",
} as const;

const PLANES: LandingPlan[] = [
  {
    name: "Básico",
    amount: PRECIOS_ESTUDIANTE.basico,
    featured: false,
    items: [
      "Evaluación de tu perfil y de tu plan de estudios",
      "Asesoría en el llenado del formulario (IRCC o DS-160)",
      "Checklist documental según tu país de destino",
      "Resolución de dudas por WhatsApp hasta presentar",
    ],
    wa: WA_BASICO,
    izipayKey: "estudianteBasico",
  },
  {
    name: "Estándar",
    amount: PRECIOS_ESTUDIANTE.estandar,
    badge: "Recomendado",
    featured: true,
    items: [
      "Todo lo del servicio Básico",
      "Orientación para elegir institución y postular",
      "Revisión documental completa: fondos, patrocinio y arraigo",
      "Redacción de tu carta de explicación o plan de estudios",
      "Acompañamiento en la carga al portal del IRCC, o en el pago SEVIS y la cita (EE. UU.)",
      "Soporte continuo hasta la decisión",
    ],
    wa: WA_ESTANDAR,
    izipayKey: "estudianteEstandar",
  },
  {
    name: "Premium",
    amount: PRECIOS_ESTUDIANTE.premium,
    featured: false,
    items: [
      "Todo lo del servicio Estándar",
      "Simulacro de entrevista consular F-1 con preguntas reales (EE. UU.)",
      "Revisión de coherencia de tu perfil público y redes sociales",
      "Respuesta guiada si la autoridad pide documentos adicionales",
      "Atención prioritaria con el asesor principal",
    ],
    wa: WA_PREMIUM,
    izipayKey: "estudiantePremium",
  },
];

const PROCESO_STEPS = [
  { number: "01", title: "Evaluación de tu perfil", text: "Revisamos tu historial académico, tus fondos y tu arraigo para detectar riesgos antes de que pagues una matrícula." },
  { number: "02", title: "Orientación para postular", text: "Te explicamos cómo elegir una institución y cómo postular. La admisión la gestionas tú directamente con la institución." },
  { number: "03", title: "Llenado del formulario", text: "Te asesoramos en el formulario oficial: la solicitud del permiso de estudio en el IRCC o el DS-160 para la visa F-1." },
  { number: "04", title: "Revisión documental", text: "Revisamos que fondos, carta de aceptación o I-20 y sustentos cuenten la misma historia antes de presentarlos." },
  { number: "05", title: "Seguimiento y entrevista", text: "Te acompañamos hasta la decisión y, para EE. UU., te preparamos para la entrevista consular." },
] as const;

const FAQS = [
  {
    q: "¿Ustedes me consiguen la admisión en la institución?",
    a: "No. La admisión la gestiona el estudiante directamente con la institución. Te orientamos sobre cómo elegir y cómo postular, y te ayudamos con los formularios de la visa y la revisión documental.",
  },
  {
    q: "¿Garantizan la aprobación del permiso de estudio o de la visa F-1?",
    a: "No. La decisión es exclusiva del oficial del IRCC (Canadá) o del oficial consular (EE. UU.). Nuestro trabajo es que tu solicitud no tenga errores evitables y que tu expediente sea coherente.",
  },
  {
    q: "¿Cuánto dinero debo demostrar para estudiar en Canadá?",
    a: "El IRCC exige demostrar la matrícula del primer año, un monto mínimo para manutención que actualiza periódicamente y el costo de transporte. Ese monto subió en 2026, así que confírmalo en canada.ca antes de aplicar. Para EE. UU., el I-20 indica el costo estimado que debes poder cubrir.",
  },
  {
    q: "¿Puedo trabajar mientras estudio?",
    a: "Con límites. En Canadá, los estudiantes elegibles pueden trabajar fuera del campus hasta 24 horas por semana durante el periodo de clases. En EE. UU., con visa F-1 el trabajo se limita, en general, a empleos dentro del campus de hasta 20 horas semanales durante el periodo lectivo. Estudiar no debe plantearse como una forma de ir a trabajar.",
  },
  {
    q: "¿Puedo llevar a mi familia?",
    a: "Depende del país y del programa. En Canadá, desde 2024 el permiso de trabajo abierto para cónyuges se limita principalmente a estudiantes de maestría, doctorado y ciertos programas profesionales. En EE. UU., el cónyuge con visa F-2 no puede trabajar. Lo revisamos según tu caso.",
  },
  {
    q: "¿Sirve un curso corto con visa de turista?",
    a: "En Canadá, los cursos de 6 meses o menos pueden hacerse sin permiso de estudio. En EE. UU., la visa B1/B2 solo permite estudios recreativos breves que no otorgan créditos; un programa académico o un curso intensivo de inglés de más de 18 horas semanales requiere visa F-1.",
  },
  {
    q: "¿Qué pasa si ya me negaron una visa antes?",
    a: "No te impide aplicar, pero debes declararlo y explicar qué cambió. Revisamos el motivo del rechazo anterior antes de que presentes una nueva solicitud.",
  },
  {
    q: "¿Atienden fuera de Perú?",
    a: "Sí. La atención es 100% online y acompañamos a estudiantes de Perú, Colombia, Ecuador, México y otros países de Latinoamérica.",
  },
] as const;

export const metadata: Metadata = {
  title: "Visa de Estudiante para Canadá y EE. UU. desde Perú — Asesoría",
  description:
    "Prepara tu permiso de estudio de Canadá o tu visa F-1 con asesoría en formularios y revisión documental. Evalúa tu perfil antes de pagar matrícula. Atención 100% online.",
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: "Visa de Estudiante para Canadá y EE. UU. | GoViaje",
    description:
      "Permiso de estudio de Canadá y visa F-1: orientación para postular, llenado de formularios y revisión documental. No conseguimos admisiones ni garantizamos aprobaciones.",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Asesoría para visa de estudiante (permiso de estudio de Canadá y visa F-1 de EE. UU.)",
  provider: { "@id": "https://goviaje.uk/#organization", "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
  areaServed: ["PE", "CO", "MX", "EC"],
  url: URL,
  description:
    "Orientación para postular a una institución, asesoría en el llenado del formulario oficial y revisión documental para el permiso de estudio de Canadá o la visa F-1. La admisión la gestiona el estudiante.",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
    { "@type": "ListItem", position: 2, name: "Visa de estudiante", item: URL },
  ],
};

export default function VisaEstudiante() {
  return (
    <main className="min-h-screen bg-white pb-20 text-slate-900 sm:pb-0">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <SiteHeader />

      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-[#0B1F3A] px-4 pb-14 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,200,150,0.14),transparent_42%),linear-gradient(315deg,rgba(255,255,255,0.08),transparent_36%)]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="pt-14 sm:pt-20 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-10">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full border border-[#00C896]/30 bg-[#00C896]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#00C896]">
                Visa de estudiante — Canadá y EE. UU.
              </p>
              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight min-[375px]:text-5xl md:text-6xl">
                Visa de estudiante para Canadá y Estados Unidos
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 min-[375px]:text-lg">
                Prepara un expediente que demuestre por qué estudias y por qué vuelves. Te orientamos sobre cómo postular a una institución y preparamos contigo los formularios de tu solicitud. Asesoría dirigida por nuestro fundador, con más de 10 años preparando solicitudes de visa.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BtnAnchor href="#filtro" className="w-full sm:w-auto">
                  Evalúa si tu perfil está listo
                  <ArrowIcon />
                </BtnAnchor>
                <BtnWA href={WA_GENERAL} service={SERVICE} waPosition="top" className="w-full sm:w-auto">
                  Hablar por WhatsApp
                </BtnWA>
              </div>
              <p className="mt-3 text-center text-xs text-slate-400 sm:text-left">
                No conseguimos admisiones · No garantizamos aprobaciones
              </p>
              <AvisoNoAfiliacion />
              <div className="mt-8 grid gap-3 text-sm text-slate-300 min-[375px]:grid-cols-3">
                {["Fundador con +10 años en asesoría de visas", "Canadá y EE. UU.", "100% online"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <CheckIcon className="mb-2 h-4 w-4 text-[#00C896]" />
                    <span className="font-semibold text-white">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Respuesta rápida (bloque GEO) */}
            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:p-7 lg:mt-0">
              <div className="rounded-[1.5rem] bg-white p-5 text-[#0B1F3A] sm:p-7">
                <p className="text-sm font-bold text-[#00A87D]">Respuesta rápida</p>
                <h2 className="mt-3 text-xl font-black leading-snug tracking-tight">
                  ¿Qué evalúa el oficial en una visa de estudiante?
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Que el propósito académico sea real, que tengas fondos suficientes para la matrícula y la manutención, que tengas arraigo en tu país y que haya coherencia entre tus estudios previos, el programa elegido y tu plan al volver. Si una de esas piezas no encaja, la solicitud se debilita.
                </p>
                <div className="mt-6 space-y-3">
                  {["Propósito académico", "Fondos y patrocinio", "Plan de retorno"].map((label) => (
                    <div key={label} className="flex items-center justify-between rounded-2xl bg-[#F1F5F9] px-4 py-3">
                      <span className="text-sm font-semibold">{label}</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#00C896]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PARA QUIÉN ES ═══ */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <Eyebrow>¿Para quién es?</Eyebrow>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              Este servicio es para ti si ya tienes un plan de estudio real
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-[#00C896]/30 bg-[#00C896]/5 p-6 sm:p-8">
              <p className="text-lg font-black text-[#0B1F3A]">Sí es para ti si…</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                {[
                  "Tienes carta de aceptación o I-20, o estás postulando a una institución.",
                  "Puedes demostrar fondos para matrícula y manutención, propios o de un patrocinador.",
                  "Tu programa tiene relación con tu carrera o tu trabajo actual.",
                  "Quieres presentar tu solicitud sin errores evitables.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00A87D]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
              <p className="text-lg font-black text-amber-900">No es para ti si…</p>
              <ul className="mt-5 space-y-3 text-sm text-amber-900">
                {[
                  "Buscas estudiar solo como forma de quedarte a trabajar.",
                  "No tienes fondos ni patrocinador para la matrícula y la estadía.",
                  "Buscas que alguien te consiga la admisión: eso lo gestionas tú con la institución.",
                  "Te prometieron una visa garantizada: nadie puede garantizarla.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CANADÁ VS EE. UU. ═══ */}
      <section className="bg-[#F1F5F9] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl">
            <Eyebrow>Canadá vs. Estados Unidos</Eyebrow>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              Permiso de estudio de Canadá y visa F-1: qué cambia
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              En Canadá la decisión se toma sobre tu expediente en línea, sin entrevista en la mayoría de casos. En Estados Unidos, además del formulario, hay una entrevista consular obligatoria. En ambos casos el oficial busca lo mismo: un propósito académico creíble y fondos que lo respalden.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[560px] overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white text-sm shadow-sm">
                <thead>
                  <tr className="bg-[#0B1F3A] text-white">
                    <th className="px-5 py-4 text-left font-bold">Aspecto</th>
                    <th id="canada" className="scroll-mt-24 px-5 py-4 text-left font-bold">Canadá (permiso de estudio)</th>
                    <th id="estados-unidos" className="scroll-mt-24 px-5 py-4 text-left font-bold">EE. UU. (visa F-1)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {[
                    ["Documento base", "Carta de aceptación de una institución designada (DLI) y, en la mayoría de casos, carta de atestación provincial (PAL/TAL)", "Formulario I-20 de una escuela certificada por SEVP"],
                    ["Quién decide", "Oficial del IRCC, sobre el expediente", "Oficial consular, tras la entrevista"],
                    ["Entrevista", "Generalmente no", "Sí, obligatoria"],
                    ["Tasas oficiales", "CAD 150 de solicitud + CAD 85 de biométricos", "USD 350 de SEVIS I-901 + USD 185 de visa; puede aplicarse la Visa Integrity Fee de USD 250 si se emite la visa"],
                    ["Fondos", "Matrícula del primer año + monto mínimo de manutención que fija el IRCC + transporte", "Costo estimado indicado en tu I-20"],
                    ["Puntos de riesgo", "Plan de estudio genérico, fondos sin historial, programa sin relación con tu carrera", "Respuestas inconsistentes en la entrevista, fondos poco claros, perfil de redes sociales"],
                  ].map(([aspecto, ca, us]) => (
                    <tr key={aspecto} className="align-top hover:bg-[#F8FAFC]">
                      <td className="px-5 py-4 font-semibold text-[#0B1F3A]">{aspecto}</td>
                      <td className="px-5 py-4 text-slate-700">{ca}</td>
                      <td className="px-5 py-4 text-slate-700">{us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              Actualizado: {ACTUALIZADO}. Las tasas y montos los fija cada gobierno y pueden cambiar; confírmalos antes de pagar en{" "}
              <SourceLink href={FUENTES.canada}>canada.ca</SourceLink>,{" "}
              <SourceLink href={FUENTES.canadaFondos}>fondos requeridos (IRCC)</SourceLink>,{" "}
              <SourceLink href={FUENTES.usa}>travel.state.gov</SourceLink> y{" "}
              <SourceLink href={FUENTES.sevis}>fmjfee.com</SourceLink>. Las tasas oficiales no forman parte de nuestros honorarios.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ ERRORES ═══ */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <Eyebrow>Errores frecuentes</Eyebrow>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              Los 4 errores que más debilitan una solicitud de estudios
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { num: "01", title: "Plan de estudio genérico", desc: "Una carta que podría servir para cualquier programa no explica por qué ese curso, en ese país, en este momento de tu carrera." },
              { num: "02", title: "Fondos depositados de golpe", desc: "Un saldo alto sin historial ni origen claro genera más dudas que confianza." },
              { num: "03", title: "Programa sin relación con tu perfil", desc: "Estudiar algo que no conecta con tu carrera o tu trabajo hace pensar que el objetivo es otro." },
              { num: "04", title: "No explicar por qué vuelves", desc: "El oficial necesita ver qué te espera al terminar: empleo, familia, negocio o un plan concreto en tu país." },
            ].map((item) => (
              <article key={item.num} className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1F3A] text-sm font-black text-[#00C896]">
                  {item.num}
                </span>
                <h3 className="mt-5 text-base font-black leading-snug text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROCESO ═══ */}
      <section className="bg-[#0B1F3A] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <Eyebrow dark>Cómo trabajamos</Eyebrow>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Cómo te acompañamos paso a paso</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROCESO_STEPS.map((step) => (
              <article key={step.number} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C896]/15 text-sm font-black text-[#00C896]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-base font-black leading-snug text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{step.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-slate-300">
            <strong className="text-white">Lo que no hacemos:</strong> no conseguimos admisiones, no contactamos instituciones en tu nombre y no garantizamos la aprobación. La decisión es del oficial; nuestro trabajo es que tu expediente no tenga errores evitables.
          </p>
        </div>
      </section>

      {/* ═══ FILTRO ═══ */}
      <section id="filtro" className="scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Eyebrow>Evalúa tu caso en 30 segundos</Eyebrow>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              ¿Tu perfil está listo para una visa de estudiante?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
              Responde 3 preguntas. Si tu caso puede avanzar, nos envías tus respuestas por WhatsApp y te decimos qué servicio encaja contigo.
            </p>
          </div>
          <div className="mt-10">
            <FiltroViabilidad tipo="estudiante" />
          </div>
        </div>
      </section>

      {/* ═══ PLANES ═══ */}
      <section id="planes" className="scroll-mt-10 bg-[#F1F5F9] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <Eyebrow>Planes disponibles</Eyebrow>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              Elige el servicio para tu solicitud de estudios
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
              Todos los planes incluyen evaluación inicial. La admisión a la institución y las tasas oficiales no están incluidas.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLANES.map((plan) => (
              <PlanCard key={plan.name} plan={plan} service={SERVICE} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">Sin compromiso · Respuesta en menos de 24 horas</p>
        </div>
      </section>

      {/* ═══ TRANSPARENCIA ═══ */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#E2E8F0] bg-[#F1F5F9] p-6 text-center sm:p-10">
          <h2 className="text-2xl font-black tracking-tight text-[#0B1F3A] sm:text-3xl">
            No garantizamos aprobaciones. Sí cuidamos que tu expediente no tenga errores evitables.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            El formulario oficial puede presentarse gratis por tu cuenta en los sitios del gobierno. Nuestros honorarios corresponden solo a la asesoría, el llenado de formularios y la revisión documental.
          </p>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="bg-[#F1F5F9] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <Eyebrow>Preguntas frecuentes</Eyebrow>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl">
              Dudas frecuentes sobre la visa de estudiante
            </h2>
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      {/* ═══ CTA FINAL ═══ */}
      <section className="bg-[#0B1F3A] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
            ¿Ya tienes admisión o estás postulando?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Revisamos tu perfil antes de que pagues la matrícula y te acompañamos con el formulario y los documentos, para que llegues al oficial con una solicitud coherente.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <BtnAnchor href="#filtro" className="w-full sm:w-auto">
              Evalúa si tu perfil está listo
              <ArrowIcon />
            </BtnAnchor>
            <BtnWA href={WA_GENERAL} service={SERVICE} waPosition="bottom" className="w-full sm:w-auto">
              Hablar por WhatsApp
            </BtnWA>
          </div>
          <p className="mt-3 text-sm text-slate-400">Sin compromiso · Respuesta en menos de 24 horas</p>
        </div>
      </section>

      <GuideCards
        heading="Guías útiles antes de aplicar"
        posts={[
          { href: "/blog/cuanto-dinero-necesito-visa-canadiense", title: "¿Cuánto dinero necesito para la visa canadiense? (2026)", excerpt: "Cómo evalúa el IRCC la solvencia y qué documentos presentar." },
          { href: "/blog/solvencia-economica-visa-americana", title: "Solvencia económica para la visa americana (2026)", excerpt: "Qué revisa el oficial consular sobre tus fondos." },
          { href: "/blog/preguntas-entrevista-visa-americana", title: "Preguntas de la entrevista de visa americana (2026)", excerpt: "Cómo prepararte para responder con claridad y coherencia." },
        ]}
      />

      <SiteFooter />

      <StickyMobileBar filtroHref="#filtro" waHref={WA_GENERAL} service={SERVICE} />
    </main>
  );
}

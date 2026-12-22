/* ─────────────────────────────────────────────
   GoViaje — Landing Page (mobile-first)
   Colores: navy #0B1F3A · green #00C896 · gray #F1F5F9
───────────────────────────────────────────── */

import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import WALink, { type WAService, type WAPosition } from "./components/WALink";
import GuideCards from "./components/GuideCards";
import { ADELANTO } from "./lib/empresa";
import { WA_MENSAJES, waUrl as wa } from "./lib/wa-mensajes";

export const metadata: Metadata = {
  alternates: { canonical: "https://goviaje.uk" },
};

const WHATSAPP_URL = wa(WA_MENSAJES.general);
const WHATSAPP_HERO_URL = WHATSAPP_URL;
const WHATSAPP_USA_URL = wa(WA_MENSAJES.usa);
const WHATSAPP_CANADA_URL = wa(WA_MENSAJES.canada);
const CONSULTATION_URL = WHATSAPP_HERO_URL;


const TRUST_ITEMS = [
  "Más de 10 años de experiencia de nuestro fundador en asesoría de visas",
  "Revisión documental especializada",
  "Atención 100% online",
] as const;

const HERO_TRUST_ITEMS = [
  "+10 años de experiencia",
  "Evaluación con IA",
  "Atención 100% online",
] as const;

const QUICK_LINKS = [
  {
    label: "Visa nueva a USA",
    benefit: "Empieza tu B1/B2 con orden",
    icon: "🇺🇸",
    href: "/visa-usa",
    featured: true,
  },
  {
    label: "Renovación de Visa USA",
    benefit: "Cuida tu exención de entrevista",
    icon: "🔄",
    href: "/renovacion-visa-americana",
    featured: false,
  },
  {
    label: "Adelanto de cita USA",
    benefit: "Deja de refrescar el sistema",
    icon: "📅",
    href: "/adelanto-cita-visa-americana",
    featured: false,
  },
  {
    label: "Visa Canadá",
    benefit: "Prepara tu solicitud al IRCC",
    icon: "🇨🇦",
    href: "/visa-canada",
    featured: false,
  },
  {
    label: "Visa de estudiante",
    benefit: "Canadá y EE. UU., formulario en orden",
    icon: "🎓",
    href: "#estudios-trabajo",
    featured: false,
  },
  {
    label: "Visa de trabajo",
    benefit: "Si ya tienes oferta de empleo",
    icon: "💼",
    href: "#estudios-trabajo",
    featured: false,
  },
] as const;

const WHY_CHOOSE = [
  {
    title: "Más de 10 años de experiencia de nuestro fundador en asesoría de visas",
    desc: "Nuestro fundador lleva más de una década asesorando solicitudes de visa para Estados Unidos y Canadá. Conocemos qué revisa el consulado y cómo preparar un caso sólido.",
  },
  {
    title: "Especialistas en visas, no en viajes",
    desc: "No vendemos paquetes ni vuelos. Nos dedicamos exclusivamente a la gestión de visas de turismo. Eso nos permite conocer a fondo cada solicitud y sus requisitos.",
  },
  {
    title: "Evaluación previa de tu caso",
    desc: "Analizamos tu perfil antes de iniciar el proceso para identificar fortalezas, riesgos y oportunidades de mejora en tu solicitud.",
  },
  {
    title: "Revisión documental rigurosa",
    desc: "Revisamos cada documento antes de presentarlo. Detectamos errores y observaciones que podrían afectar tu proceso.",
  },
  {
    title: "Acompañamiento durante todo el proceso",
    desc: "Te guiamos desde la evaluación inicial hasta la presentación de tu solicitud para que avances con claridad y confianza.",
  },
  {
    title: "Atención 100% online",
    desc: "Realiza todo tu proceso desde cualquier lugar. Atendemos viajeros de distintos países de Latinoamérica de forma remota.",
  },
] as const;

const SERVICES = [
  {
    title: "Visa Americana nueva",
    description: "Llegas a la entrevista con el DS-160 ordenado y sabiendo qué revisar antes de aplicar.",
    href: "/visa-usa",
    featured: true,
  },
  {
    title: "Renovación de Visa USA",
    description: "Evitas contradecir tu visa anterior y cuidas la posibilidad de renovar sin entrevista.",
    href: "/renovacion-visa-americana",
    featured: false,
  },
  {
    title: "Adelanto de cita USA",
    description: "Si ya tienes fecha lejana, dejas de refrescar el sistema y te avisamos si aparece un cupo.",
    href: "/adelanto-cita-visa-americana",
    featured: false,
  },
  {
    title: "Visa Canadá",
    description: "Requisitos, formularios y preparación de tu solicitud canadiense.",
    href: "/visa-canada",
    featured: false,
  },
  {
    title: "Visa de estudiante",
    description: "Visa F-1 para EE. UU. o permiso de estudio para Canadá: orientación para postular y asesoría en los formularios.",
    href: "#estudios-trabajo",
    featured: false,
  },
  {
    title: "Visa de trabajo",
    description: "EE. UU. o Canadá: si ya conseguiste una oferta de empleo, te ayudamos con los formularios y la revisión documental.",
    href: "#estudios-trabajo",
    featured: false,
  },
] as const;

const USA_FEATURES = [
  "Visa de turismo B1/B2 — primera solicitud",
  "Volver a aplicar después de un rechazo",
  "Asesoría para el formulario DS-160",
  "Perfilado previo del caso",
  "Orientación para entrevista consular",
  "Claridad antes de pagar la tasa consular",
] as const;

const CANADA_FEATURES = [
  "Visa de turismo (Temporary Resident Visa)",
  "Revisión de requisitos según tu nacionalidad",
  "Asesoría en formularios y documentación",
  "Preparación de carta de motivos de viaje",
  "Acompañamiento 100% online",
  "Orientación sobre tiempos y proceso IRCC",
] as const;

const ESTUDIO_TRABAJO_FEATURES = [
  "Permiso de estudio de Canadá y visa F-1 de EE. UU.",
  "Orientación sobre cómo elegir y postular a una institución",
  "Visa de trabajo si ya tienes una oferta de empleo",
  "Asesoría en el llenado de formularios oficiales",
  "Revisión documental de fondos, arraigo y sustentos",
  "Lineamientos oficiales, sin promesas de empleo ni admisión",
] as const;

const PROCESS_STEPS = [
  { step: "01", title: "Evaluamos tu perfil", desc: "Analizamos tu caso con rigor antes de iniciar cualquier trámite." },
  { step: "02", title: "Definimos el servicio", desc: "Te indicamos el camino correcto según tu destino y situación." },
  { step: "03", title: "Preparamos documentación", desc: "Formularios, checklist y revisión de soportes." },
  { step: "04", title: "Te acompañamos", desc: "Hasta tu cita consular o presentación de solicitud." },
  { step: "05", title: "Seguimiento", desc: "Monitoreo y orientación post-trámite cuando aplica." },
] as const;

const BLOG_POSTS = [
  {
    title: "Solvencia económica para la visa americana (2026)",
    excerpt: "No hay un monto mínimo oficial. Qué evalúa realmente el oficial consular y qué documentos ayudan.",
    tag: "Estados Unidos",
    href: "/blog/solvencia-economica-visa-americana",
  },
  {
    title: "Preguntas en la entrevista de visa americana B1/B2 (2026)",
    excerpt: "Las preguntas más comunes en la entrevista consular y cómo prepararte para responder con naturalidad.",
    tag: "Estados Unidos",
    href: "/blog/preguntas-entrevista-visa-americana",
  },
  {
    title: "Visa canadiense rechazada: qué hacer y cómo volver a aplicar (2026)",
    excerpt: "Cómo leer las notas del oficial, cuándo conviene volver a aplicar y qué documentación mejora tu caso.",
    tag: "Canadá",
    href: "/blog/visa-canadiense-rechazada-que-hacer",
  },
  {
    title: "¿Peruanos necesitan visa para México? Requisitos 2026",
    excerpt: "Sí, desde mayo de 2024. Exonerados con visa de EE.UU., Canadá, Schengen, UK o Japón. Requisitos y cita consular en Lima.",
    tag: "México",
    href: "/blog/visa-mexico-peruanos-requisitos",
  },
] as const;

const FAQS = [
  {
    q: "¿GoViaje garantiza la aprobación de la visa?",
    a: "No. Ninguna empresa puede garantizar la aprobación. Nuestro trabajo es asesorarte con un proceso riguroso, transparente y basado en más de 10 años de experiencia de nuestro fundador en asesoría de visas para maximizar la calidad de tu solicitud.",
  },
  {
    q: "¿Atienden 100% online?",
    a: "Sí. Todo nuestro proceso de asesoría es remoto. Atendemos principalmente a clientes de Perú, Colombia, México y Ecuador.",
  },
  {
    q: "¿Pueden ayudarme si ya me rechazaron una visa?",
    a: "Sí. Evaluamos tu caso previo, identificamos posibles causas del rechazo y definimos un plan de acción antes de una nueva solicitud.",
  },
  {
    q: "¿Pueden adelantar mi cita?",
    a: `Monitoreamos disponibilidad consular mediante Agenda VisaBot. ${ADELANTO.proveedor} ${ADELANTO.disponibilidad} ${ADELANTO.devolucion}`,
  },
  {
    q: "¿También asesoran visas de estudio y de trabajo?",
    a: "Sí, para Canadá y Estados Unidos. Te orientamos y te ayudamos con los formularios y la revisión documental. La admisión a la institución y la oferta de empleo las consigues tú: no conseguimos empleo ni admisiones. No vendemos vuelos, hoteles ni paquetes turísticos.",
  },
] as const;

/* ── Iconos SVG inline ── */

function IconWhatsApp({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconArrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

function IconCheck({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

/* ── Componentes UI reutilizables ── */

function BtnPrimary({
  href,
  children,
  external = false,
  className = "",
  waPosition,
  waService,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
  waPosition?: WAPosition;
  waService?: WAService;
}) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#00C896] px-6 py-3 text-sm font-semibold text-[#0B1F3A] shadow-lg shadow-[#00C896]/20 transition hover:bg-[#00A87D] sm:text-base ${className}`;
  if (waPosition) {
    return (
      <WALink href={href} cta_position={waPosition} service={waService ?? "general"} className={cls}>
        {children}
      </WALink>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cls}
    >
      {children}
    </a>
  );
}

function BtnWhatsApp({
  href,
  children,
  className = "",
  cta_position = "middle",
  service = "general",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  cta_position?: WAPosition;
  service?: WAService;
}) {
  return (
    <WALink
      href={href}
      cta_position={cta_position}
      service={service}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1fb855] sm:text-base ${className}`}
    >
      <IconWhatsApp className="h-5 w-5" />
      {children}
    </WALink>
  );
}

function BtnOutline({
  href,
  children,
  external = false,
  className = "",
  waPosition,
  waService,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
  waPosition?: WAPosition;
  waService?: WAService;
}) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0B1F3A]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:border-[#0B1F3A]/40 hover:shadow-sm sm:text-base ${className}`;
  if (waPosition) {
    return (
      <WALink href={href} cta_position={waPosition} service={waService ?? "general"} className={cls}>
        {children}
      </WALink>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cls}
    >
      {children}
    </a>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-[#00C896]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#00A87D]">
      {children}
    </span>
  );
}

function SectionTitle({
  children,
  className = "text-[#0B1F3A]",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`text-2xl font-bold tracking-tight sm:text-3xl ${className}`}>
      {children}
    </h2>
  );
}

function FeatureList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00C896]/15 text-[#00A87D]">
            <IconCheck className="h-3 w-3" />
          </span>
          <span className="text-sm leading-relaxed text-slate-600 sm:text-base">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── Página principal ── */

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />

      <main className="pb-20 sm:pb-0">
        {/* ═══════════ HERO ═══════════ */}
        <section className="relative overflow-hidden bg-[#0B1F3A] px-4 pb-8 pt-7 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#00C896]/10 blur-3xl sm:h-80 sm:w-80" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-6xl">
            <div className="inline-flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#00C896] sm:max-w-none sm:text-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00C896]" />
              Especialistas en visas de turismo • 100% online
            </div>

            <h1 className="mt-4 line-clamp-2 max-w-[calc(100vw-2rem)] text-[1.35rem] font-bold leading-[1.18] tracking-tight text-white min-[375px]:text-[1.5rem] sm:mt-6 sm:max-w-3xl sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Prepara tu visa con experiencia e inteligencia artificial
            </h1>

            <p className="mt-3 line-clamp-2 max-w-[calc(100vw-2rem)] text-[0.8125rem] leading-snug text-slate-300 min-[375px]:text-sm sm:mt-4 sm:max-w-3xl sm:text-lg sm:leading-relaxed">
              Visas de turismo, estudio y trabajo para Estados Unidos y Canadá. Más de 10 años ayudando a viajeros a aplicar con mayor confianza.
            </p>

            <div className="mt-5 flex max-w-[calc(100vw-2rem)] flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-start">
              <BtnPrimary href={CONSULTATION_URL} external waPosition="top" waService="general" className="w-full max-w-full sm:w-auto">
                Evaluar mi perfil con IA
                <IconArrow />
              </BtnPrimary>
              <WALink
                href={WHATSAPP_HERO_URL}
                cta_position="top"
                service="general"
                className="inline-flex min-h-12 w-full max-w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:w-auto sm:text-base"
              >
                <IconWhatsApp className="h-5 w-5 shrink-0 text-[#25D366]" />
                <span className="truncate">Hablar por WhatsApp</span>
              </WALink>
            </div>

            <div className="mt-5 grid max-w-[calc(100vw-2rem)] gap-2 min-[375px]:grid-cols-3 sm:mt-6 sm:max-w-3xl sm:gap-3">
              {HERO_TRUST_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex min-h-10 min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium leading-snug text-slate-200 sm:text-sm"
                >
                  <IconCheck className="h-4 w-4 shrink-0 text-[#00C896]" />
                  <span className="min-w-0">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ NAVEGACIÓN RÁPIDA ═══════════ */}
        <section className="border-b border-[#E2E8F0] bg-white px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
          <div className="mx-auto w-full min-w-0 max-w-6xl">
            <h2 className="text-xl font-bold tracking-tight text-[#0B1F3A] sm:text-2xl">
              ¿Qué necesitas hoy?
            </h2>

            <div className="mt-4 grid max-w-[calc(100vw-2rem)] grid-cols-2 gap-3 sm:max-w-none sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`flex min-h-[64px] min-w-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left shadow-sm transition hover:border-[#00C896]/40 hover:bg-white hover:shadow-md sm:min-h-24 sm:flex-col sm:items-start sm:justify-center ${
                    link.featured
                      ? "col-span-2 border-[#00C896]/40 bg-[#0B1F3A] text-white lg:col-span-1 lg:bg-[#F1F5F9] lg:text-[#0B1F3A]"
                      : "border-[#E2E8F0] bg-[#F1F5F9] text-[#0B1F3A]"
                  }`}
                >
                  <span className="text-2xl leading-none sm:text-3xl" aria-hidden>
                    {link.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight sm:text-base">{link.label}</span>
                    <span className={`mt-0.5 block text-xs leading-snug ${link.featured ? "text-slate-300 lg:text-slate-500" : "text-slate-500"}`}>
                      {link.benefit}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ ¿POR QUÉ ELEGIR GOVIAJE? ═══════════ */}
        <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <SectionTitle>¿Por qué elegir GoViaje?</SectionTitle>
              <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
                Gestionamos tu solicitud de visa con rigor, transparencia y acompañamiento real en cada etapa.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:border-[#00C896]/30 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00C896]/10 text-sm font-bold text-[#00A87D]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-4 text-base font-semibold leading-snug text-[#0B1F3A]">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BtnPrimary href={CONSULTATION_URL} external waPosition="middle" waService="general" className="w-full sm:w-auto">
                Agenda tu asesoría gratuita
                <IconArrow />
              </BtnPrimary>
              <BtnWhatsApp href={WHATSAPP_URL} cta_position="middle" service="general" className="w-full sm:w-auto">
                Hablar por WhatsApp
              </BtnWhatsApp>
            </div>
          </div>
        </section>

        {/* ═══════════ SERVICIOS ═══════════ */}
        <section id="servicios" className="bg-[#F1F5F9] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <SectionLabel>Nuestros servicios</SectionLabel>
              <SectionTitle className="mt-3 text-[#0B1F3A]">
                Asesoría especializada en visas de turismo
              </SectionTitle>
              <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
                No somos agencia de viajes. Nos enfocamos exclusivamente en la gestión y preparación de tu solicitud de visa.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <a
                  key={service.title}
                  href={service.href}
                  className={`group flex flex-col rounded-2xl border p-6 shadow-sm transition hover:shadow-md ${
                    service.featured
                      ? "border-[#00C896]/40 bg-gradient-to-br from-[#0B1F3A] to-[#132D52] sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8 lg:p-8"
                      : "border-[#E2E8F0] bg-white hover:border-[#00C896]/40"
                  }`}
                >
                  <div className={service.featured ? "flex-1" : ""}>
                    {service.featured && (
                      <span className="mb-3 inline-flex rounded-full bg-[#00C896] px-3 py-1 text-xs font-semibold text-[#0B1F3A]">
                        Servicio más solicitado
                      </span>
                    )}
                    <h3 className={`text-lg font-semibold sm:text-xl ${service.featured ? "text-white" : "text-[#0B1F3A]"}`}>
                      {service.title}
                    </h3>
                    <p className={`mt-2 flex-1 text-sm leading-relaxed sm:text-base ${service.featured ? "text-slate-300" : "text-slate-600"}`}>
                      {service.description}
                    </p>
                  </div>
                  <span className={`mt-4 inline-flex shrink-0 items-center gap-1 text-sm font-medium ${service.featured ? "text-[#00C896] lg:mt-0" : "text-[#00A87D]"}`}>
                    Ver detalle
                    <IconArrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ VISA USA ═══════════ */}
        <section id="visa-usa" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <SectionLabel>Estados Unidos</SectionLabel>
                <SectionTitle className="mt-3">Visa de turismo a USA</SectionTitle>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Esta asesoría es para tu primera visa americana B1/B2 o para volver a aplicar tras un rechazo. Si tu visa venció, ve a la{" "}
                  <a href="/renovacion-visa-americana" className="font-semibold text-[#008F6B] underline">renovación</a>.
                  Si ya tienes una cita lejana, ve al{" "}
                  <a href="/adelanto-cita-visa-americana" className="font-semibold text-[#008F6B] underline">adelanto de cita</a>.
                </p>
                <FeatureList items={USA_FEATURES} />
                <p className="mt-5 rounded-xl border border-[#00C896]/20 bg-[#00C896]/5 px-4 py-3 text-sm leading-relaxed text-slate-700">
                  ¿No sabes cuánto dinero debes tener ni qué documentos llevar?{" "}
                  <a href="/blog/solvencia-economica-visa-americana" className="font-semibold text-[#008F6B] underline hover:text-[#006B52]">
                    Lee nuestra guía sobre cómo demostrar solvencia económica para la visa americana
                  </a>.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <BtnPrimary href={CONSULTATION_URL} external waPosition="middle" waService="visa-usa" className="w-full sm:w-auto">
                    Agendar asesoría gratuita
                    <IconArrow />
                  </BtnPrimary>
                  <BtnWhatsApp href={WHATSAPP_USA_URL} cta_position="middle" service="visa-usa" className="w-full sm:w-auto">
                    Asesoría por WhatsApp
                  </BtnWhatsApp>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-semibold text-[#0B1F3A]">¿Qué incluye la asesoría USA?</h3>
                <div className="mt-5 space-y-3">
                  {[
                    { label: "Evaluación de tu caso", value: "Asesor especializado" },
                    { label: "Formulario DS-160", value: "Revisión experta" },
                    { label: "Documentación", value: "Checklist personalizado" },
                    { label: "Entrevista consular", value: "Simulación y tips" },
                    { label: "Rechazo previo", value: "Revisión antes de reaplicar" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between rounded-xl bg-[#F1F5F9] px-4 py-3">
                      <span className="text-sm font-medium text-slate-700">{row.label}</span>
                      <span className="rounded-full bg-[#00C896]/10 px-2.5 py-0.5 text-xs font-semibold text-[#00A87D]">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs text-slate-500">
                  La aprobación depende exclusivamente del consulado. No garantizamos resultados.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ VISA CANADÁ ═══════════ */}
        <section id="visa-canada" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <div className="rounded-2xl border border-[#E2E8F0] bg-gradient-to-br from-[#0B1F3A] to-[#132D52] p-6 text-white sm:p-8">
                  <p className="text-sm font-medium text-[#00C896]">Temporary Resident Visa</p>
                  <p className="mt-2 text-2xl font-bold">Visa de turismo Canadá</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    El proceso canadiense evalúa vínculos con tu país, propósito del viaje y capacidad económica. Te ayudamos a presentar un caso sólido y bien documentado.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {["IRCC", "Biometría", "Carta motivos", "Soportes"].map((tag) => (
                      <span key={tag} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <SectionLabel>Canadá</SectionLabel>
                <SectionTitle className="mt-3">Visa de turismo a Canadá</SectionTitle>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Asesoría completa para tu visa de turismo canadiense. Revisamos requisitos según tu nacionalidad y te guiamos en cada paso del proceso ante IRCC.
                </p>
                <FeatureList items={CANADA_FEATURES} />
                <div className="mt-8">
                  <BtnWhatsApp href={WHATSAPP_CANADA_URL} cta_position="middle" service="visa-canada" className="w-full sm:w-auto">
                    Consultar visa Canadá
                  </BtnWhatsApp>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ ESTUDIOS Y TRABAJO ═══════════ */}
        <section id="estudios-trabajo" className="bg-[#F1F5F9] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <SectionLabel>Estudios y trabajo</SectionLabel>
                <SectionTitle className="mt-3">Visa de estudiante y visa de trabajo</SectionTitle>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Para Canadá y Estados Unidos. Te explicamos los lineamientos oficiales y te ayudamos con los formularios y la revisión documental. La admisión y la oferta de empleo las consigues tú: así cuidamos que tu solicitud sea real y coherente.
                </p>
                <FeatureList items={ESTUDIO_TRABAJO_FEATURES} />
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <BtnPrimary href="/visa-estudiante-usa" className="w-full">
                    Estudiar en EE. UU. (F-1)
                    <IconArrow />
                  </BtnPrimary>
                  <BtnPrimary href="/visa-trabajo-usa" className="w-full">
                    Trabajar en EE. UU.
                    <IconArrow />
                  </BtnPrimary>
                  <BtnPrimary href="/visa-estudiante-canada" className="w-full">
                    Estudiar en Canadá
                    <IconArrow />
                  </BtnPrimary>
                  <BtnPrimary href="/visa-trabajo-canada" className="w-full">
                    Trabajar en Canadá
                    <IconArrow />
                  </BtnPrimary>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-semibold text-[#0B1F3A]">Antes de escribirnos</h3>
                <div className="mt-5 space-y-3">
                  {[
                    { label: "Estudios", value: "Admisión o postulación en curso" },
                    { label: "Trabajo", value: "Oferta de empleo por escrito" },
                    { label: "Fondos", value: "Matrícula y manutención" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3 rounded-xl bg-[#F1F5F9] px-4 py-3">
                      <span className="text-sm font-medium text-slate-700">{row.label}</span>
                      <span className="rounded-full bg-[#00C896]/10 px-2.5 py-0.5 text-right text-xs font-semibold text-[#00A87D]">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <BtnWhatsApp href={wa(WA_MENSAJES.estudianteUsa)} cta_position="middle" service="visa-estudiante-usa" className="w-full">
                    Consultar estudios en EE. UU.
                  </BtnWhatsApp>
                  <BtnWhatsApp href={wa(WA_MENSAJES.estudianteCanada)} cta_position="middle" service="visa-estudiante-canada" className="w-full">
                    Consultar estudios en Canadá
                  </BtnWhatsApp>
                </div>
                <p className="mt-5 text-xs text-slate-500">
                  No conseguimos empleo ni admisiones, y no garantizamos aprobaciones: la decisión es de la autoridad migratoria.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ ASESORÍA GRATUITA ═══════════ */}
        <section id="asesoria" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-gradient-to-br from-[#0B1F3A] to-[#132D52] p-8 text-center shadow-sm sm:p-12">
              <SectionLabel>Antes de aplicar</SectionLabel>
              <SectionTitle className="mt-3 text-white">
                Agenda una asesoría gratuita con un especialista
              </SectionTitle>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Conversamos sobre tu caso, identificamos fortalezas y posibles riesgos, y te orientamos sobre el mejor camino antes de que inicies tu solicitud.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <BtnPrimary href={CONSULTATION_URL} external waPosition="middle" waService="general">
                  Agendar asesoría gratuita
                  <IconArrow />
                </BtnPrimary>
                <BtnWhatsApp href={WHATSAPP_URL} cta_position="middle" service="general">
                  Hablar por WhatsApp
                </BtnWhatsApp>
              </div>
              <p className="mt-4 text-xs text-slate-400 sm:text-sm">
                La asesoría no garantiza aprobación. La decisión final depende del oficial consular.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════ ADELANTO DE CITAS — VISABOT ═══════════ */}
        <section id="adelanto-citas" className="bg-[#F1F5F9] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <SectionLabel>Agenda VisaBot</SectionLabel>
                <SectionTitle className="mt-3">
                  Monitoreo inteligente de citas consulares
                </SectionTitle>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Gracias a nuestra alianza tecnológica con <strong className="font-semibold text-[#0B1F3A]">Agenda VisaBot</strong>, podemos monitorear oportunidades de adelanto de cita cuando exista disponibilidad en el sistema consular. {ADELANTO.proveedor}
                </p>
                <p className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm">
                  {ADELANTO.disponibilidad} {ADELANTO.devolucion}
                </p>
                <BtnOutline href="/adelanto-cita-visa-americana" className="mt-8 w-full sm:w-auto">
                  Ver adelanto de cita
                  <IconArrow />
                </BtnOutline>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
                <div className="space-y-3">
                  {[
                    { label: "Monitoreo automatizado 24/7 del sistema consular", status: "Activo" },
                    { label: "Alerta ante nueva disponibilidad", status: "Automático" },
                    { label: "Gestión de adelanto de cita", status: "Bajo demanda" },
                    { label: "Solo visa americana", status: "USA" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between rounded-xl bg-[#F1F5F9] px-4 py-3.5">
                      <span className="text-sm font-medium text-slate-700">{row.label}</span>
                      <span className="rounded-full bg-[#00C896]/10 px-2.5 py-0.5 text-xs font-semibold text-[#00A87D]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ PROCESO ═══════════ */}
        <section id="proceso" className="bg-[#0B1F3A] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <SectionLabel>Nuestro método</SectionLabel>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Un proceso claro en 5 pasos
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-slate-300">
                Sabrás exactamente qué esperar en cada etapa, sin sorpresas ni promesas vacías.
              </p>
            </div>

            <div className="mt-10 space-y-3 sm:mt-12">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:items-center sm:gap-6 sm:p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00C896] text-sm font-bold text-[#0B1F3A]">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-white sm:text-lg">{item.title}</p>
                    <p className="mt-0.5 text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 text-center sm:mt-12 sm:p-10">
              <h3 className="text-xl font-bold text-white sm:text-2xl">¿Listo para iniciar tu proceso?</h3>
              <p className="mx-auto mt-3 max-w-xl text-base text-slate-300">
                Recibe una evaluación profesional de tu caso y conoce los pasos a seguir.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <BtnPrimary href={CONSULTATION_URL} external waPosition="middle" waService="general" className="w-full sm:w-auto">
                  Agenda tu asesoría gratuita
                  <IconArrow />
                </BtnPrimary>
                <BtnWhatsApp href={WHATSAPP_HERO_URL} cta_position="middle" service="general" className="w-full sm:w-auto">
                  Hablar por WhatsApp
                </BtnWhatsApp>
              </div>
            </div>
          </div>
        </section>

        <GuideCards
          heading="Últimas guías"
          posts={BLOG_POSTS.map((p) => ({ href: p.href, title: p.title, excerpt: p.excerpt }))}
        />

        {/* ═══════════ FAQ ═══════════ */}
        <section id="faq" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <SectionLabel>Preguntas frecuentes</SectionLabel>
              <SectionTitle className="mt-3">Resolvemos tus dudas</SectionTitle>
              <p className="mt-3 text-base text-slate-600">
                Respuestas claras y honestas sobre nuestro servicio.
              </p>
            </div>

            <div className="mt-10 space-y-3">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0B1F3A] sm:px-6 sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <svg
                      className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </summary>
                  <div className="border-t border-[#E2E8F0] px-5 pb-4 pt-2 sm:px-6 sm:pb-5">
                    <p className="text-sm leading-relaxed text-slate-600">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-[#F1F5F9] p-6 text-center sm:p-8">
              <h3 className="text-xl font-bold text-[#0B1F3A] sm:text-2xl">¿Todavía tienes dudas?</h3>
              <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
                Nuestro equipo puede orientarte sobre tu situación específica.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <BtnWhatsApp href={WHATSAPP_HERO_URL} cta_position="middle" service="general" className="w-full sm:w-auto">
                  Hablar por WhatsApp
                </BtnWhatsApp>
                <BtnPrimary href={CONSULTATION_URL} external waPosition="middle" waService="general" className="w-full sm:w-auto">
                  Agendar asesoría
                  <IconArrow />
                </BtnPrimary>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ CTA FINAL — WHATSAPP ═══════════ */}
        <section id="cta" className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F3A] to-[#132D52] px-6 py-10 text-center shadow-xl sm:px-12 sm:py-16">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Empieza hoy con una evaluación profesional de tu caso
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Recibe orientación especializada para tu visa de turismo y conoce tus posibilidades antes de aplicar.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BtnPrimary href={CONSULTATION_URL} external waPosition="bottom" waService="general" className="w-full sm:w-auto">
                Agendar asesoría gratuita
                <IconArrow />
              </BtnPrimary>
              <BtnWhatsApp href={WHATSAPP_URL} cta_position="bottom" service="general" className="w-full sm:w-auto">
                Hablar por WhatsApp
              </BtnWhatsApp>
            </div>
            <p className="mt-5 text-xs text-slate-400">
              Respuesta rápida · Sin compromiso · No garantizamos aprobación
            </p>
          </div>
        </section>

        {/* ═══════════ RECURSOS PARA TU VIAJE ═══════════ */}
        <section className="px-4 pb-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#00C896]/30 bg-gradient-to-br from-[#00C896]/10 via-white to-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-4">
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00C896]/15 text-[#00A87D] sm:flex">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.5 2.7 4 6 4 9s-1.5 6.3-4 9c-2.5-2.7-4-6-4-9s1.5-6.3 4-9Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8" />
                  </svg>
                </div>
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#00C896] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0B1F3A]">
                    Recursos para tu viaje
                  </span>
                  <p className="mt-2 text-base font-semibold text-[#0B1F3A] sm:text-lg">
                    ¿Ya tienes tu visa lista? Consigue tu eSIM internacional con descuento.
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Internet en tu celular desde que aterrizas, sin roaming ni chips físicos.
                  </p>
                </div>
              </div>
              <div className="flex w-full shrink-0 flex-col items-center gap-1.5 sm:w-auto">
                <a
                  href="https://datosdeviaje.com?sca_ref=155885.qqrcgiz8z5q"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#00C896] px-6 py-3.5 text-sm font-black text-[#0B1F3A] shadow-lg shadow-[#00C896]/30 transition hover:bg-[#00A87D] sm:w-auto sm:text-base"
                >
                  Usar código GOVIAJESIM
                  <IconArrow className="h-4 w-4" />
                </a>
                <span className="text-xs text-slate-500">(enlace de afiliado)</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter notaMarca="GoViaje es una marca de AMG Comunica SAC – RUC 20606668733" />

      {/* ═══════════ STICKY WHATSAPP — MOBILE ═══════════ */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E2E8F0] bg-white/95 p-3 backdrop-blur-lg sm:hidden">
        <div className="flex gap-2">
          <WALink
            href={CONSULTATION_URL}
            cta_position="floating"
            service="general"
            className="flex min-h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#00C896] px-3 py-3 text-xs font-semibold leading-tight text-[#0B1F3A] min-[375px]:text-sm"
          >
            Asesoría gratis
            <IconArrow className="h-3.5 w-3.5 shrink-0" />
          </WALink>
          <WALink
            href={WHATSAPP_URL}
            cta_position="floating"
            service="general"
            className="flex min-h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 py-3 text-sm font-semibold text-white"
          >
            <IconWhatsApp className="h-4 w-4" />
            <span className="truncate">WhatsApp</span>
          </WALink>
        </div>
      </div>
    </div>
  );
}

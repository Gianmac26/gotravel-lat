import type { ReactNode } from "react";
import type { WAService } from "../WALink";
import AvisoNoAfiliacion from "../AvisoNoAfiliacion";
import FiltroViabilidad, { type FiltroTipo } from "./FiltroViabilidad";
import {
  Eyebrow,
  BtnAnchor,
  BtnWA,
  PlanCard,
  FaqList,
  SourceLink,
  CheckIcon,
  XIcon,
  ArrowIcon,
  type LandingPlan,
} from "./LandingUI";

/**
 * Secciones reutilizables de las landings de Estudios y Trabajo (EE. UU. y Canadá).
 * Mismas clases y colores que /visa-canada: no crean una línea gráfica nueva.
 */

const SECTION = "px-4 py-14 sm:px-6 sm:py-20 lg:px-8";
const H2 = "mt-3 text-3xl font-black tracking-tight text-[#0B1F3A] sm:text-4xl";

export function Hero({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  waHref,
  service,
  note,
  chips,
  quick,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  waHref: string;
  service: WAService;
  note: string;
  chips: string[];
  quick: { question: string; answer: string; bullets: string[] };
}) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] px-4 pb-14 pt-5 text-white sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,200,150,0.14),transparent_42%),linear-gradient(315deg,rgba(255,255,255,0.08),transparent_36%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="pt-14 sm:pt-20 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-10">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full border border-[#00C896]/30 bg-[#00C896]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#00C896]">
              {eyebrow}
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight min-[375px]:text-5xl md:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 min-[375px]:text-lg">{subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BtnAnchor href="#filtro" className="w-full sm:w-auto">
                {ctaLabel}
                <ArrowIcon />
              </BtnAnchor>
              <BtnWA href={waHref} service={service} waPosition="top" className="w-full sm:w-auto">
                Hablar por WhatsApp
              </BtnWA>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400 sm:text-left">{note}</p>
            <AvisoNoAfiliacion />
            <div className="mt-8 grid gap-3 text-sm text-slate-300 min-[375px]:grid-cols-3">
              {chips.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <CheckIcon className="mb-2 h-4 w-4 text-[#00C896]" />
                  <span className="font-semibold text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Respuesta rápida: bloque pensado para ser citado por buscadores e IA (GEO) */}
          <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:p-7 lg:mt-0">
            <div className="rounded-[1.5rem] bg-white p-5 text-[#0B1F3A] sm:p-7">
              <p className="text-sm font-bold text-[#00A87D]">Respuesta rápida</p>
              <h2 className="mt-3 text-xl font-black leading-snug tracking-tight">{quick.question}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{quick.answer}</p>
              <div className="mt-6 space-y-3">
                {quick.bullets.map((label) => (
                  <div key={label} className="flex items-center justify-between gap-3 rounded-2xl bg-[#F1F5F9] px-4 py-3">
                    <span className="text-sm font-semibold">{label}</span>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00C896]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  intro,
  center = false,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className={`${H2} ${center ? "mx-auto max-w-2xl" : ""} scroll-mt-24`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-base leading-7 text-slate-600 ${center ? "mx-auto max-w-2xl" : ""}`}>{intro}</p>}
    </div>
  );
}

/** Lista de requisitos en dos columnas. */
export function Checklist({
  eyebrow,
  title,
  intro,
  items,
  gray = false,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  items: { title: string; desc: string }[];
  gray?: boolean;
  id?: string;
}) {
  return (
    <section className={`${gray ? "bg-[#F1F5F9]" : ""} ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl">
          <SectionIntro eyebrow={eyebrow} title={title} intro={intro} id={id} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map((it) => (
              <li key={it.title} className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#00A87D]" />
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">{it.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{it.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Tarjetas numeradas (tipos de visa, errores frecuentes, etc.). */
export function NumberedCards({
  eyebrow,
  title,
  intro,
  items,
  gray = false,
  cols = 3,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  items: { title: string; desc: string; tag?: string }[];
  gray?: boolean;
  cols?: 2 | 3 | 4;
}) {
  const grid = cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section className={`${gray ? "bg-[#F1F5F9]" : ""} ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <SectionIntro eyebrow={eyebrow} title={title} intro={intro} center />
        <div className={`mt-10 grid gap-4 ${grid}`}>
          {items.map((item, i) => (
            <article key={item.title} className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-sm font-black text-[#00C896]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.tag && (
                  <span className="rounded-full bg-[#00C896]/10 px-2.5 py-1 text-xs font-bold text-[#00A87D]">{item.tag}</span>
                )}
              </div>
              <h3 className="mt-5 text-base font-black leading-snug text-[#0B1F3A]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Paso a paso oficial (fondo oscuro). */
export function Steps({
  eyebrow,
  title,
  steps,
  footer,
}: {
  eyebrow: string;
  title: string;
  steps: { title: string; text: string }[];
  footer?: ReactNode;
}) {
  const lg = steps.length >= 6 ? "lg:grid-cols-3" : "lg:grid-cols-5";
  return (
    <section className="bg-[#0B1F3A] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
        </div>
        <ol className={`mt-10 grid gap-4 md:grid-cols-2 ${lg}`}>
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00C896]/15 text-sm font-black text-[#00C896]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-base font-black leading-snug text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{step.text}</p>
            </li>
          ))}
        </ol>
        {footer && <div className="mt-8 max-w-3xl text-sm leading-6 text-slate-300">{footer}</div>}
      </div>
    </section>
  );
}

/** Tabla con fuente y fecha de actualización. */
export function DataTable({
  eyebrow,
  title,
  intro,
  head,
  rows,
  source,
  gray = false,
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  head: string[];
  rows: string[][];
  source: ReactNode;
  gray?: boolean;
  id?: string;
}) {
  return (
    <section className={`${gray ? "bg-[#F1F5F9]" : ""} ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl">
          <SectionIntro eyebrow={eyebrow} title={title} intro={intro} id={id} />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white text-sm shadow-sm">
              <thead>
                <tr className="bg-[#0B1F3A] text-white">
                  {head.map((h) => (
                    <th key={h} className="px-5 py-4 text-left font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {rows.map((row) => (
                  <tr key={row[0]} className="align-top hover:bg-[#F8FAFC]">
                    {row.map((cell, i) => (
                      <td key={i} className={`px-5 py-4 ${i === 0 ? "font-semibold text-[#0B1F3A]" : "text-slate-700"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">{source}</p>
        </div>
      </div>
    </section>
  );
}

/** Tarjetas de alerta en ámbar (estafas, cuándo no aplicar, cambios recientes). */
export function AlertCards({
  eyebrow,
  title,
  intro,
  items,
  source,
  gray = false,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  items: { title: string; desc: string }[];
  source?: ReactNode;
  gray?: boolean;
}) {
  return (
    <section className={`${gray ? "bg-[#F1F5F9]" : ""} ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl">
          <SectionIntro eyebrow={eyebrow} title={title} intro={intro} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.title} className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                <p className="font-bold text-amber-900">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-amber-800">{item.desc}</p>
              </div>
            ))}
          </div>
          {source && <p className="mt-4 text-xs leading-5 text-slate-500">{source}</p>}
        </div>
      </div>
    </section>
  );
}

/** Dos columnas: lo que sí / lo que no. */
export function SiNo({
  eyebrow,
  title,
  siTitle,
  si,
  noTitle,
  no,
  gray = false,
}: {
  eyebrow: string;
  title: string;
  siTitle: string;
  si: string[];
  noTitle: string;
  no: string[];
  gray?: boolean;
}) {
  return (
    <section className={`${gray ? "bg-[#F1F5F9]" : ""} ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <SectionIntro eyebrow={eyebrow} title={title} center />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-[#00C896]/30 bg-[#00C896]/5 p-6 sm:p-8">
            <p className="text-lg font-black text-[#0B1F3A]">{siTitle}</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {si.map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00A87D]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <p className="text-lg font-black text-amber-900">{noTitle}</p>
            <ul className="mt-5 space-y-3 text-sm text-amber-900">
              {no.map((t) => (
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
  );
}

export function Filtro({ tipo, title, intro }: { tipo: FiltroTipo; title: string; intro: string }) {
  return (
    <section id="filtro" className={`scroll-mt-20 ${SECTION}`}>
      <div className="mx-auto max-w-3xl">
        <SectionIntro eyebrow="Evalúa tu caso en 30 segundos" title={title} intro={intro} center />
        <div className="mt-10">
          <FiltroViabilidad tipo={tipo} />
        </div>
      </div>
    </section>
  );
}

export function Planes({
  title,
  intro,
  planes,
  service,
}: {
  title: string;
  intro: string;
  planes: LandingPlan[];
  service: WAService;
}) {
  return (
    <section id="planes" className={`scroll-mt-10 bg-[#F1F5F9] ${SECTION}`}>
      <div className="mx-auto max-w-6xl">
        <SectionIntro eyebrow="Servicios disponibles" title={title} intro={intro} center />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {planes.map((plan) => (
            <PlanCard key={plan.name} plan={plan} service={service} />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          No garantizamos aprobaciones: la decisión es de la autoridad migratoria. Sin compromiso · Respuesta en menos de 24 horas
        </p>
      </div>
    </section>
  );
}

export function Faq({ title, faqs }: { title: string; faqs: readonly { q: string; a: string }[] }) {
  return (
    <section className={SECTION}>
      <div className="mx-auto max-w-4xl">
        <SectionIntro eyebrow="Preguntas frecuentes" title={title} center />
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}

export function CtaFinal({
  title,
  text,
  ctaLabel,
  waHref,
  service,
  extra,
}: {
  title: string;
  text: string;
  ctaLabel: string;
  waHref: string;
  service: WAService;
  extra?: ReactNode;
}) {
  return (
    <section className="bg-[#0B1F3A] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">{text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BtnAnchor href="#filtro" className="w-full sm:w-auto">
            {ctaLabel}
            <ArrowIcon />
          </BtnAnchor>
          <BtnWA href={waHref} service={service} waPosition="bottom" className="w-full sm:w-auto">
            Hablar por WhatsApp
          </BtnWA>
        </div>
        {extra && <div className="mt-4 text-sm text-slate-400">{extra}</div>}
      </div>
    </section>
  );
}

export function Fuente({ updated, links }: { updated: string; links: { href: string; label: string }[] }) {
  return (
    <>
      Actualizado: {updated}. Fuentes oficiales:{" "}
      {links.map((l, i) => (
        <span key={l.href}>
          <SourceLink href={l.href}>{l.label}</SourceLink>
          {i < links.length - 1 ? ", " : ". "}
        </span>
      ))}
      Los montos y requisitos los fija cada gobierno y pueden cambiar; confírmalos antes de pagar. Las tasas oficiales no forman parte de nuestros honorarios.
    </>
  );
}

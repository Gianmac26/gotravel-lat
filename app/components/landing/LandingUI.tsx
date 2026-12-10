import type { ReactNode } from "react";
import WALink, { type WAPosition, type WAService } from "../WALink";
import LineaHonorarios from "../LineaHonorarios";
import { PAYMENTS, izipayPay, type IzipayPlanKey } from "../../lib/payments";
import { EMPRESA } from "../../lib/empresa";

/**
 * Piezas visuales compartidas por las landings de Visa de Estudiante y Visa de Trabajo.
 * Replican 1:1 las clases de /visa-canada (misma línea gráfica, colores y tipografía).
 */

export function wa(text: string) {
  return `https://wa.me/51928672932?text=${encodeURIComponent(text)}`;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-black uppercase tracking-wide ${
        dark ? "bg-[#00C896]/15 text-[#00C896]" : "bg-[#00C896]/10 text-[#00A87D]"
      }`}
    >
      {children}
    </p>
  );
}

const PRIMARY_CLS =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#00C896] px-6 py-3 text-sm font-black text-[#0B1F3A] shadow-lg shadow-[#00C896]/20 transition hover:bg-[#00b386] min-[375px]:text-base";

/** Botón principal hacia un ancla o URL interna (no WhatsApp). */
export function BtnAnchor({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`${PRIMARY_CLS} ${className}`}>
      {children}
    </a>
  );
}

export function BtnWA({
  href,
  children,
  service,
  className = "",
  waPosition = "middle",
}: {
  href: string;
  children: ReactNode;
  service: WAService;
  className?: string;
  waPosition?: WAPosition;
}) {
  return (
    <WALink
      href={href}
      cta_position={waPosition}
      service={service}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-black text-white shadow-lg shadow-[#25D366]/20 transition hover:bg-[#1fb855] min-[375px]:text-base ${className}`}
    >
      <WAIcon className="h-5 w-5 shrink-0" />
      <span>{children}</span>
    </WALink>
  );
}

export type LandingPlan = {
  name: string;
  /** Monto en soles. null = aún sin precio publicado: se muestra "Cotizar por WhatsApp". */
  amount: number | null;
  badge?: string;
  featured: boolean;
  items: string[];
  wa: string;
  /** Link de Izipay en lib/payments.ts. Si no existe, el plan se solicita por WhatsApp. */
  izipayKey?: IzipayPlanKey;
};

export function PlanCard({ plan, service }: { plan: LandingPlan; service: WAService }) {
  const izipay = plan.izipayKey ? PAYMENTS.izipay.links[plan.izipayKey] : null;
  const pay = plan.izipayKey ? izipayPay(plan.izipayKey) : null;
  const canPay = !!izipay && !!pay && plan.amount !== null && pay.available;
  const price = plan.amount !== null ? `S/${plan.amount.toLocaleString("en-US")}` : null;

  const waAfterPay = izipay
    ? `${EMPRESA.whatsappHref}?text=${encodeURIComponent(
        `Hola, acabo de pagar el ${izipay.label} por Izipay. Adjunto mi comprobante para iniciar mi trámite.`,
      )}`
    : "";

  return (
    <div
      className={`relative rounded-3xl p-6 shadow-sm ${
        plan.featured ? "border-2 border-[#00C896] bg-white shadow-xl" : "border border-[#E2E8F0] bg-white"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-4 left-6 rounded-full bg-[#00C896] px-4 py-2 text-sm font-bold text-[#0B1F3A]">
          {plan.badge}
        </span>
      )}
      <h3 className="text-2xl font-black text-[#0B1F3A]">{plan.name}</h3>
      {price ? (
        <p className="mt-4 text-4xl font-black text-[#00A87D]">{price}</p>
      ) : (
        <p className="mt-4 text-2xl font-black text-[#00A87D]">Cotiza según tu caso</p>
      )}
      <LineaHonorarios />
      <ul className="mt-6 grow space-y-3">
        {plan.items.map((item) => (
          <li key={item} className="flex gap-3 text-sm">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00A87D]" />
            <span className="text-slate-700">{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 space-y-3">
        {canPay && izipay && pay ? (
          <>
            <a
              href={pay.href}
              {...(pay.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#0B1F3A] px-5 py-4 font-bold text-white transition hover:bg-[#162d52]"
            >
              Pagar {price} con Izipay
            </a>
            <p className="text-center text-[11px] leading-4 text-slate-400">
              Pago seguro con tarjeta, Yape, Plin o QR.
              <br />
              En tu estado de cuenta: <span className="font-semibold">{PAYMENTS.izipay.merchantDescriptor}</span>
            </p>
            {pay.external && (
            <p className="text-center text-xs text-slate-500">
              Después de pagar,{" "}
              <WALink
                href={waAfterPay}
                cta_position="middle"
                service={service}
                event="payment_proof_click"
                className="font-medium text-[#25D366] hover:underline"
              >
                envía tu comprobante por WhatsApp
              </WALink>{" "}
              para iniciar tu trámite.
            </p>
            )}
          </>
        ) : (
          <WALink
            href={plan.wa}
            cta_position="middle"
            service={service}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0B1F3A] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#0d2548]"
          >
            <WAIcon className="h-4 w-4 shrink-0" />
            {price ? "Solicitar por WhatsApp" : "Cotizar por WhatsApp"}
          </WALink>
        )}
      </div>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <div className="mt-10 space-y-3">
      {faqs.map((faq) => (
        <details key={faq.q} className="group rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-[#0B1F3A]">
            <span>{faq.q}</span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-slate-500 transition group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="px-6 pb-5 text-sm leading-7 text-slate-600">{faq.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Barra fija inferior en móvil (mismo patrón que /visa-canada). */
export function StickyMobileBar({ filtroHref, waHref, service }: { filtroHref: string; waHref: string; service: WAService }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-2 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
      <a
        href={filtroHref}
        className="flex flex-1 items-center justify-center rounded-full bg-[#0B1F3A] px-4 py-3 text-sm font-bold text-white"
      >
        Evaluar mi caso
      </a>
      <WALink
        href={waHref}
        cta_position="floating"
        service={service}
        className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white"
      >
        <WAIcon className="h-4 w-4 shrink-0" />
        WhatsApp
      </WALink>
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#008F6B] underline underline-offset-2 hover:text-[#0B1F3A]">
      {children}
    </a>
  );
}

// ═══ ICONS ═══

export function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export function XIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

export function WAIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/** JSON-LD de una landing de servicio: FAQPage + Service + BreadcrumbList (con nodo padre por país). */
export function landingJsonLd({
  url,
  name,
  serviceType,
  description,
  faqs,
  parent,
}: {
  url: string;
  name: string;
  serviceType: string;
  description: string;
  faqs: readonly { q: string; a: string }[];
  parent: { name: string; url: string };
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      serviceType,
      provider: { "@id": "https://goviaje.uk/#organization", "@type": "Organization", name: "GoViaje", url: "https://goviaje.uk" },
      areaServed: ["PE", "CO", "MX", "EC"],
      url,
      description,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "https://goviaje.uk" },
        { "@type": "ListItem", position: 2, name: parent.name, item: parent.url },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];
}

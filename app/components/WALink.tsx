"use client";
import type { ReactNode } from "react";

export type WAService = "visa-usa" | "visa-canada" | "visa-estudiante-usa" | "visa-trabajo-usa" | "visa-estudiante-canada" | "visa-trabajo-canada" | "general";
export type WAPosition = "top" | "middle" | "bottom" | "floating";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function detectService(pathname: string): WAService {
  if (pathname.startsWith("/visa-estudiante-usa")) return "visa-estudiante-usa";
  if (pathname.startsWith("/visa-trabajo-usa")) return "visa-trabajo-usa";
  if (pathname.startsWith("/visa-estudiante-canada")) return "visa-estudiante-canada";
  if (pathname.startsWith("/visa-trabajo-canada")) return "visa-trabajo-canada";
  if (
    pathname.startsWith("/visa-usa") ||
    pathname.startsWith("/renovacion-visa-americana") ||
    pathname.startsWith("/adelanto-cita-visa-americana") ||
    /visa-americana|adelantar-cita|adelanto-cita|me-negaron|renovacion-visa|tramitar-visa|solvencia-economica|preguntas-entrevista|razones-rechazo|cuanto-cuesta-demora-visa-americana|como-llenar-ds|requisitos-visa-americana/.test(pathname)
  ) return "visa-usa";
  if (
    pathname.startsWith("/visa-canada") ||
    /canadiense|carta-invitacion|cuanto-cuesta-demora-visa-canada/.test(pathname)
  ) return "visa-canada";
  return "general";
}

export default function WALink({
  href,
  service = "auto",
  cta_position,
  event = "whatsapp_click",
  className,
  children,
}: {
  href: string;
  service?: WAService | "auto";
  cta_position: WAPosition;
  event?: string;
  className?: string;
  children: ReactNode;
}) {
  function handleClick() {
    try {
      window.dataLayer = window.dataLayer || [];
      const resolvedService: WAService =
        service === "auto" ? detectService(window.location.pathname) : service;
      const page_path = window.location.pathname;

      window.dataLayer.push({ event, page_path, cta_position, service: resolvedService });

      if (typeof window.gtag === "function") {
        if (event === "whatsapp_click") {
          window.gtag("event", "generate_lead", { page_path, cta_position, service: resolvedService });
        } else if (event === "payment_proof_click") {
          window.gtag("event", "payment_proof_click", { page_path, service: resolvedService });
        }
      }

      // Meta Pixel: Lead solo para prospectos (no customer_whatsapp_click ni payment_proof_click)
      if (event === "whatsapp_click" && typeof window.fbq === "function") {
        window.fbq("track", "Lead", { content_name: resolvedService, content_category: cta_position });
      }
    } catch {}
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      data-wa-event={event}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}

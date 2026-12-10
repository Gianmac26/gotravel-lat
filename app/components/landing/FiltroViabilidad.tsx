"use client";
import { useState } from "react";
import WALink, { type WAService } from "../WALink";
import { EMPRESA } from "../../lib/empresa";

type FiltroOpcion = { value: string; label: string };
type FiltroPregunta = { id: string; label: string; opciones: FiltroOpcion[] };
type FiltroConfig = {
  service: WAService;
  preguntas: FiltroPregunta[];
  esViable: (r: Record<string, string>) => boolean;
  mensaje: (l: Record<string, string>) => string;
  textoViable: string;
  textoNoViable: string;
  recursosNoViable: { href: string; label: string }[];
};

// Las reglas viven aquí (componente cliente): las funciones no pueden pasarse como props desde una página de servidor.
const CONFIGS: Record<"estudiante" | "trabajo", FiltroConfig> = {
  estudiante: {
    service: "visa-estudiante",
    preguntas: [
      {
        id: "pais",
        label: "¿A qué país quieres ir a estudiar?",
        opciones: [
          { value: "canada", label: "Canadá" },
          { value: "usa", label: "Estados Unidos" },
          { value: "nose", label: "Aún no decido" },
        ],
      },
      {
        id: "admision",
        label: "¿Ya tienes admisión en una institución?",
        opciones: [
          { value: "si", label: "Sí, tengo carta de aceptación / I-20" },
          { value: "proceso", label: "Estoy postulando" },
          { value: "no", label: "Todavía no" },
        ],
      },
      {
        id: "fondos",
        label: "¿Cómo cubrirás matrícula y manutención?",
        opciones: [
          { value: "propios", label: "Ahorros propios" },
          { value: "patrocinador", label: "Padres o patrocinador" },
          { value: "prestamo", label: "Préstamo o beca" },
          { value: "nose", label: "Aún no lo sé" },
        ],
      },
    ],
    esViable: (r) => (r.admision === "si" || r.admision === "proceso") && r.fondos !== "nose",
    mensaje: (l) =>
      `Hola GoViaje, vengo de la página de Visa de Estudiante. País: ${l.pais}. Admisión: ${l.admision}. Fondos: ${l.fondos}.`,
    textoViable:
      "Con una admisión en marcha y los fondos definidos, ya podemos revisar tu perfil y preparar contigo el formulario. Envíanos tus respuestas y te decimos qué servicio encaja con tu caso.",
    textoNoViable:
      "Para una visa de estudiante necesitas, como mínimo, estar postulando a una institución y saber cómo vas a demostrar fondos para la matrícula y la manutención. Te recomendamos revisar primero los requisitos oficiales:",
    recursosNoViable: [
      { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html", label: "Permiso de estudio de Canadá (canada.ca)" },
      { href: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html", label: "Visa de estudiante F-1 de EE. UU. (travel.state.gov)" },
      { href: "/blog/cuanto-dinero-necesito-visa-canadiense", label: "Cómo se evalúa la solvencia económica (guía GoViaje)" },
    ],
  },
  trabajo: {
    service: "visa-trabajo",
    preguntas: [
      {
        id: "oferta",
        label: "¿Tienes una oferta de empleo por escrito de una empresa del país?",
        opciones: [
          { value: "si", label: "Sí" },
          { value: "no", label: "No" },
        ],
      },
      {
        id: "tramite",
        label: "¿El empleador ya inició su parte del trámite (LMIA, petición I-129 u oferta en el portal del IRCC)?",
        opciones: [
          { value: "si", label: "Sí" },
          { value: "no", label: "No" },
          { value: "nose", label: "No sé" },
        ],
      },
      {
        id: "perfil",
        label: "¿Cuántos años de experiencia tienes en tu profesión u oficio?",
        opciones: [
          { value: "0-2", label: "Menos de 2 años" },
          { value: "2-5", label: "De 2 a 5 años" },
          { value: "5+", label: "Más de 5 años" },
        ],
      },
    ],
    esViable: (r) => r.oferta === "si",
    mensaje: (l) =>
      `Hola GoViaje, vengo de la página de Visa de Trabajo. Oferta de empleo: ${l.oferta}. Trámite del empleador: ${l.tramite}. Experiencia: ${l.perfil}.`,
    textoViable:
      "Con una oferta de empleo por escrito ya podemos revisar qué ruta oficial te corresponde y ayudarte con los formularios y la documentación. Envíanos tus respuestas y te orientamos.",
    textoNoViable:
      "En casi todos los casos, una visa de trabajo empieza con un empleador que te contrata. Sin oferta de empleo no hay un trámite que podamos preparar, y desconfía de quien te cobre por conseguirte uno. Revisa las fuentes oficiales:",
    recursosNoViable: [
      { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html", label: "Permisos de trabajo de Canadá (canada.ca)" },
      { href: "https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html", label: "Visas de trabajo temporal de EE. UU. (travel.state.gov)" },
      { href: "/visa-estudiante", label: "¿Te interesa estudiar? Revisa la ruta de estudios" },
    ],
  },
};

export default function FiltroViabilidad({ tipo }: { tipo: "estudiante" | "trabajo" }) {
  const { service, preguntas, esViable, mensaje, textoViable, textoNoViable, recursosNoViable } = CONFIGS[tipo];
  const [resp, setResp] = useState<Record<string, string>>({});
  const [enviado, setEnviado] = useState(false);

  const completo = preguntas.every((p) => resp[p.id]);
  const labels = Object.fromEntries(
    preguntas.map((p) => [p.id, p.opciones.find((o) => o.value === resp[p.id])?.label ?? ""]),
  );
  const viable = completo && esViable(resp);
  const waHref = `${EMPRESA.whatsappHref}?text=${encodeURIComponent(mensaje(labels))}`;

  function evaluar() {
    if (!completo) return;
    setEnviado(true);
    try {
      const result = esViable(resp) ? "viable" : "no_viable";
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "qualifier_result", service, result, page_path: window.location.pathname });
      if (typeof window.gtag === "function") {
        window.gtag("event", "qualifier_result", { service, result, page_path: window.location.pathname });
      }
    } catch {}
  }

  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
      <div className="space-y-6">
        {preguntas.map((p, i) => (
          <fieldset key={p.id}>
            <legend className="text-base font-bold text-[#0B1F3A]">
              {i + 1}. {p.label}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.opciones.map((o) => {
                const active = resp[p.id] === o.value;
                return (
                  <button
                    key={o.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setResp((r) => ({ ...r, [p.id]: o.value }));
                      setEnviado(false);
                    }}
                    className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "border-[#00C896] bg-[#00C896]/10 text-[#0B1F3A]"
                        : "border-[#E2E8F0] bg-[#F1F5F9] text-slate-700 hover:border-[#00C896]/40"
                    }`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <button
        type="button"
        onClick={evaluar}
        disabled={!completo}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#00C896] px-6 py-3 text-base font-black text-[#0B1F3A] shadow-lg shadow-[#00C896]/20 transition hover:bg-[#00b386] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        Ver resultado
      </button>

      {enviado && completo && (
        <div
          aria-live="polite"
          className={`mt-6 rounded-2xl border p-5 sm:p-6 ${viable ? "border-[#00C896]/40 bg-[#00C896]/5" : "border-amber-200 bg-amber-50"}`}
        >
          {viable ? (
            <>
              <p className="text-base font-bold text-[#0B1F3A]">Tu caso puede avanzar</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{textoViable}</p>
              <WALink
                href={waHref}
                cta_position="middle"
                service={service}
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-black text-white shadow-lg shadow-[#25D366]/20 transition hover:bg-[#1fb855] sm:w-auto"
              >
                Enviar mis respuestas por WhatsApp
              </WALink>
            </>
          ) : (
            <>
              <p className="text-base font-bold text-amber-900">Todavía no es el momento de pagar una asesoría</p>
              <p className="mt-2 text-sm leading-6 text-amber-800">{textoNoViable}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {recursosNoViable.map((r) => (
                  <li key={r.href}>
                    <a
                      href={r.href}
                      {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="font-semibold text-[#0B1F3A] underline underline-offset-2"
                    >
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-amber-800">
                ¿Crees que tu caso es distinto?{" "}
                <WALink href={waHref} cta_position="middle" service={service} className="font-semibold underline underline-offset-2">
                  Escríbenos igual por WhatsApp
                </WALink>
                .
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

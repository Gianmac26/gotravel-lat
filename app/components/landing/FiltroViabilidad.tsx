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

export type FiltroTipo = "estudianteUsa" | "estudianteCanada" | "trabajoUsa" | "trabajoCanada";

const FONDOS: FiltroPregunta = {
  id: "fondos",
  label: "¿Cómo cubrirás matrícula y manutención?",
  opciones: [
    { value: "propios", label: "Ahorros propios" },
    { value: "patrocinador", label: "Padres o patrocinador" },
    { value: "prestamo", label: "Préstamo o beca" },
    { value: "nose", label: "Aún no lo sé" },
  ],
};

const OFERTA: FiltroPregunta = {
  id: "oferta",
  label: "¿Tienes una oferta de empleo por escrito de una empresa del país?",
  opciones: [
    { value: "si", label: "Sí" },
    { value: "no", label: "No" },
  ],
};

const TEXTO_VIABLE_ESTUDIO =
  "Con una admisión en marcha y los fondos definidos, ya podemos revisar tu perfil y preparar contigo la solicitud. Envíanos tus respuestas y te decimos qué servicio encaja con tu caso.";
const TEXTO_VIABLE_TRABAJO =
  "Con una oferta de empleo por escrito ya podemos revisar qué ruta oficial te corresponde y ayudarte con los formularios y la documentación. Envíanos tus respuestas y te orientamos.";
const TEXTO_NO_VIABLE_TRABAJO =
  "En casi todos los casos, una visa de trabajo empieza con un empleador que te contrata. Sin oferta de empleo no hay un trámite que podamos preparar, y desconfía de quien te cobre por conseguirte uno. Revisa las fuentes oficiales:";

// Las reglas viven aquí (componente cliente): las funciones no pueden pasarse como props desde una página de servidor.
const CONFIGS: Record<FiltroTipo, FiltroConfig> = {
  estudianteUsa: {
    service: "visa-estudiante-usa",
    preguntas: [
      {
        id: "admision",
        label: "¿Ya tienes tu I-20 o admisión en una escuela de EE. UU.?",
        opciones: [
          { value: "si", label: "Sí, tengo mi I-20" },
          { value: "proceso", label: "Estoy postulando" },
          { value: "no", label: "Todavía no" },
        ],
      },
      FONDOS,
      {
        id: "retorno",
        label: "¿Qué harás al terminar tus estudios?",
        opciones: [
          { value: "volver", label: "Volver a trabajar o emprender en mi país" },
          { value: "nose", label: "Aún no lo tengo claro" },
        ],
      },
    ],
    esViable: (r) => (r.admision === "si" || r.admision === "proceso") && r.fondos !== "nose",
    mensaje: (l) =>
      `Hola GoViaje, vengo de la página de Visa de Estudiante F-1 (EE. UU.). Admisión/I-20: ${l.admision}. Fondos: ${l.fondos}. Al terminar: ${l.retorno}.`,
    textoViable: TEXTO_VIABLE_ESTUDIO,
    textoNoViable:
      "Para la visa F-1 necesitas primero la admisión y el I-20 de una escuela certificada, y poder demostrar los fondos que indica ese I-20. Revisa los requisitos oficiales:",
    recursosNoViable: [
      { href: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html", label: "Visa de estudiante F-1 (travel.state.gov)" },
      { href: "https://studyinthestates.dhs.gov/", label: "Study in the States (DHS)" },
      { href: "/blog/solvencia-economica-visa-americana", label: "Cómo se evalúa la solvencia económica (guía GoViaje)" },
    ],
  },
  estudianteCanada: {
    service: "visa-estudiante-canada",
    preguntas: [
      {
        id: "admision",
        label: "¿Ya tienes carta de aceptación (LOA) de una institución designada (DLI)?",
        opciones: [
          { value: "si", label: "Sí, tengo mi LOA" },
          { value: "proceso", label: "Estoy postulando" },
          { value: "no", label: "Todavía no" },
        ],
      },
      FONDOS,
      {
        id: "nivel",
        label: "¿Qué tipo de programa vas a estudiar?",
        opciones: [
          { value: "college", label: "College o pregrado" },
          { value: "posgrado", label: "Maestría o doctorado" },
          { value: "idiomas", label: "Curso de idiomas" },
        ],
      },
    ],
    esViable: (r) => (r.admision === "si" || r.admision === "proceso") && r.fondos !== "nose",
    mensaje: (l) =>
      `Hola GoViaje, vengo de la página de Permiso de Estudio (Canadá). Carta de aceptación: ${l.admision}. Fondos: ${l.fondos}. Programa: ${l.nivel}.`,
    textoViable: TEXTO_VIABLE_ESTUDIO,
    textoNoViable:
      "Para el permiso de estudio necesitas una carta de aceptación de una institución designada y demostrar fondos para la matrícula, la manutención y el transporte. Revisa los requisitos oficiales:",
    recursosNoViable: [
      { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html", label: "Permiso de estudio (canada.ca)" },
      { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/prepare/designated-learning-institutions-list.html", label: "Lista oficial de instituciones designadas (DLI)" },
      { href: "/blog/cuanto-dinero-necesito-visa-canadiense", label: "Cómo evalúa el IRCC la solvencia (guía GoViaje)" },
    ],
  },
  trabajoUsa: {
    service: "visa-trabajo-usa",
    preguntas: [
      OFERTA,
      {
        id: "peticion",
        label: "¿El empleador ya presentó la petición I-129 ante USCIS?",
        opciones: [
          { value: "aprobada", label: "Sí, está aprobada (I-797)" },
          { value: "presentada", label: "Presentada, en trámite" },
          { value: "no", label: "Todavía no" },
          { value: "nose", label: "No sé" },
        ],
      },
      {
        id: "tipo",
        label: "¿Qué tipo de trabajo es?",
        opciones: [
          { value: "profesional", label: "Profesional con título (H-1B)" },
          { value: "temporal", label: "Temporal o de temporada (H-2A/H-2B)" },
          { value: "traslado", label: "Traslado dentro de mi empresa (L-1)" },
          { value: "nose", label: "No estoy seguro" },
        ],
      },
    ],
    esViable: (r) => r.oferta === "si",
    mensaje: (l) =>
      `Hola GoViaje, vengo de la página de Visa de Trabajo (EE. UU.). Oferta de empleo: ${l.oferta}. Petición I-129: ${l.peticion}. Tipo: ${l.tipo}.`,
    textoViable: TEXTO_VIABLE_TRABAJO,
    textoNoViable: TEXTO_NO_VIABLE_TRABAJO,
    recursosNoViable: [
      { href: "https://travel.state.gov/content/travel/en/us-visas/employment/temporary-worker-visas.html", label: "Visas de trabajo temporal (travel.state.gov)" },
      { href: "/visa-estudiante-usa", label: "¿Te interesa estudiar en EE. UU.? Revisa la visa F-1" },
    ],
  },
  trabajoCanada: {
    service: "visa-trabajo-canada",
    preguntas: [
      OFERTA,
      {
        id: "lmia",
        label: "¿El empleador ya obtuvo la LMIA o registró tu oferta en el portal del IRCC?",
        opciones: [
          { value: "si", label: "Sí" },
          { value: "no", label: "Todavía no" },
          { value: "nose", label: "No sé" },
        ],
      },
      {
        id: "experiencia",
        label: "¿Cuántos años de experiencia tienes en ese puesto u oficio?",
        opciones: [
          { value: "0-2", label: "Menos de 2 años" },
          { value: "2-5", label: "De 2 a 5 años" },
          { value: "5+", label: "Más de 5 años" },
        ],
      },
    ],
    esViable: (r) => r.oferta === "si",
    mensaje: (l) =>
      `Hola GoViaje, vengo de la página de Permiso de Trabajo (Canadá). Oferta de empleo: ${l.oferta}. LMIA u oferta en portal: ${l.lmia}. Experiencia: ${l.experiencia}.`,
    textoViable: TEXTO_VIABLE_TRABAJO,
    textoNoViable: TEXTO_NO_VIABLE_TRABAJO,
    recursosNoViable: [
      { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit.html", label: "Permisos de trabajo (canada.ca)" },
      { href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/protect-fraud.html", label: "Cómo protegerte del fraude (IRCC)" },
      { href: "/visa-estudiante-canada", label: "¿Te interesa estudiar en Canadá? Revisa el permiso de estudio" },
    ],
  },
};

export default function FiltroViabilidad({ tipo }: { tipo: FiltroTipo }) {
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

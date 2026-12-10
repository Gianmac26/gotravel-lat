"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { EMPRESA } from "../lib/empresa";
import WALink from "../components/WALink";

// Librería oficial del formulario incrustado de Izipay (solo se carga en /checkout).
// Doc: https://secure.micuentaweb.pe/doc/es-PE/rest/V4.0/javascript/guide/embedded/
const KR_STATIC = "https://static.micuentaweb.pe/static/js/krypton-client/V4.0";

type KRPaymentData = { clientAnswer?: unknown; rawClientAnswer: string; hash: string };
type KRInstance = {
  setFormConfig: (cfg: Record<string, unknown>) => Promise<unknown>;
  onSubmit: (cb: (data: KRPaymentData) => boolean | Promise<boolean>) => Promise<unknown>;
  onError: (cb: (err: { errorMessage?: string; detailedErrorMessage?: string }) => void) => Promise<unknown>;
};
type WinKR = Window & { KR?: KRInstance };

const PAISES = [
  { nombre: "Perú", prefijo: "+51" },
  { nombre: "Colombia", prefijo: "+57" },
  { nombre: "México", prefijo: "+52" },
  { nombre: "Ecuador", prefijo: "+593" },
  { nombre: "Otro", prefijo: "+" },
];

function cargarScript(src: string, attrs: Record<string, string> = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = src;
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    document.head.appendChild(s);
  });
}

function cargarCss(href: string) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
}

async function esperarKR(): Promise<KRInstance> {
  for (let i = 0; i < 100; i++) {
    const kr = (window as WinKR).KR;
    if (kr) return kr;
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("KR no disponible");
}

function gtagEvent(name: string, params: Record<string, unknown>) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
    window.gtag?.("event", name, params);
  } catch {
    /* la analítica nunca debe romper el pago */
  }
}

export default function CheckoutForm({
  producto,
  maxSolicitantes,
  descriptor,
}: {
  producto: { id: string; label: string; amount: number };
  maxSolicitantes: number;
  descriptor: string;
}) {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [pais, setPais] = useState("Perú");
  const [telefono, setTelefono] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [terminos, setTerminos] = useState(false);
  const [paso, setPaso] = useState<"datos" | "pago">("datos");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formToken, setFormToken] = useState<string | null>(null);
  const publicKeyRef = useRef("");

  const total = producto.amount * cantidad;
  const prefijo = PAISES.find((p) => p.nombre === pais)?.prefijo ?? "+";
  const whatsapp = (prefijo === "+" ? "+" : prefijo) + telefono.replace(/\D/g, "");

  const waAyuda = `${EMPRESA.whatsappHref}?text=${encodeURIComponent(
    `Hola GoViaje, tengo una consulta para pagar el ${producto.label}.`,
  )}`;

  useEffect(() => {
    gtagEvent("begin_checkout", {
      currency: "PEN",
      value: producto.amount,
      items: [{ item_id: producto.id, item_name: producto.label, price: producto.amount, quantity: 1 }],
    });
  }, [producto.amount, producto.id, producto.label]);

  // Paso 2: con el formToken en el DOM, cargamos la librería de Izipay y montamos el formulario.
  useEffect(() => {
    if (paso !== "pago" || !formToken) return;
    let cancelado = false;

    (async () => {
      try {
        cargarCss(`${KR_STATIC}/ext/classic-reset.css`);
        await cargarScript(`${KR_STATIC}/stable/kr-payment-form.min.js`, {
          "kr-public-key": publicKeyRef.current,
          "kr-language": "es-ES",
        });
        await cargarScript(`${KR_STATIC}/ext/classic.js`);
        const KR = await esperarKR();
        if (cancelado) return;
        await KR.setFormConfig({ formToken, "kr-language": "es-ES" });
        await KR.onError((e) => setError(e.detailedErrorMessage || e.errorMessage || "El pago no se completó."));
        await KR.onSubmit(async (data) => {
          const res = await fetch("/api/pagos/izipay/validar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ "kr-answer": data.rawClientAnswer, "kr-hash": data.hash }),
          });
          const r = (await res.json().catch(() => null)) as
            | { ok: boolean; orderId?: string; plan?: string; total?: number; firma?: string }
            | null;
          if (r?.ok && r.orderId && r.firma) {
            const q = new URLSearchParams({ orden: r.orderId, plan: r.plan ?? "", total: String(r.total ?? 0), f: r.firma });
            router.push(`/pago/exito?${q.toString()}`);
          } else {
            setError("No pudimos confirmar tu pago. Si se realizó un cargo, escríbenos por WhatsApp con tu número de orden.");
          }
          return false; // evita la redirección por defecto de la librería
        });
      } catch {
        if (!cancelado) setError("No pudimos cargar el formulario de pago. Recarga la página o escríbenos por WhatsApp.");
      }
    })();

    return () => {
      cancelado = true;
    };
  }, [paso, formToken, router]);

  async function continuar(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!terminos) {
      setError("Debes aceptar los Términos y condiciones y la Política de privacidad.");
      return;
    }
    if (!/^\+[1-9]\d{7,14}$/.test(whatsapp)) {
      setError("Revisa tu número de WhatsApp (incluye el código de país si elegiste «Otro»).");
      return;
    }
    setCargando(true);
    try {
      const res = await fetch("/api/pagos/izipay/crear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: producto.id, nombre, email, whatsapp, pais, cantidad, terminos }),
      });
      const r = (await res.json().catch(() => null)) as
        | { formToken?: string; publicKey?: string; error?: string; campos?: string[] }
        | null;
      if (!res.ok || !r?.formToken) {
        setError(
          r?.error === "datos_invalidos"
            ? `Revisa estos datos: ${(r.campos ?? []).join(", ")}.`
            : "La pasarela no está disponible en este momento. Inténtalo en unos minutos o escríbenos por WhatsApp.",
        );
        return;
      }
      publicKeyRef.current = r.publicKey ?? "";
      setFormToken(r.formToken);
      setPaso("pago");
      gtagEvent("add_payment_info", {
        currency: "PEN",
        value: total,
        payment_type: "izipay",
        items: [{ item_id: producto.id, item_name: producto.label, price: producto.amount, quantity: cantidad }],
      });
    } catch {
      setError("Sin conexión. Revisa tu internet e inténtalo de nuevo.");
    } finally {
      setCargando(false);
    }
  }

  const input =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0B1F3A] outline-none focus:border-[#00A87D] focus:ring-2 focus:ring-[#00C896]/30";

  return (
    <div className="mt-8 space-y-6">
      {/* Resumen */}
      <section className="rounded-3xl border-2 border-[#00C896] bg-white p-6 shadow-sm">
        <h2 className="text-xl font-black text-[#0B1F3A]">{producto.label}</h2>
        <dl className="mt-4 space-y-2 text-sm text-slate-700">
          <div className="flex justify-between">
            <dt>Precio por solicitante</dt>
            <dd className="font-semibold">S/ {producto.amount.toLocaleString("en-US")}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Solicitantes</dt>
            <dd className="font-semibold">{cantidad}</dd>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
            <dt className="font-bold text-[#0B1F3A]">Total</dt>
            <dd className="text-2xl font-black text-[#00A87D]">S/ {total.toLocaleString("en-US")}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs leading-snug text-slate-500">
          Honorarios de asesoría GoViaje. No incluye tasas consulares oficiales, que se pagan aparte directamente al
          gobierno.
        </p>
      </section>

      {paso === "datos" ? (
        <form onSubmit={continuar} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" noValidate>
          <h2 className="text-lg font-black text-[#0B1F3A]">1. Tus datos</h2>
          <label className="block text-sm font-semibold text-slate-700">
            Nombre completo
            <input className={input} value={nombre} onChange={(e) => setNombre(e.target.value)} required minLength={3} maxLength={80} autoComplete="name" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Correo electrónico
            <input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            País de residencia
            <select className={input} value={pais} onChange={(e) => setPais(e.target.value)}>
              {PAISES.map((p) => (
                <option key={p.nombre} value={p.nombre}>
                  {p.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            WhatsApp
            <div className="mt-1 flex gap-2">
              <span className="flex items-center rounded-xl border border-slate-300 bg-slate-50 px-3 text-slate-600">{prefijo}</span>
              <input
                className={`${input} mt-0`}
                type="tel"
                inputMode="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder={pais === "Otro" ? "Código de país + número" : "Número"}
                required
                autoComplete="tel-national"
              />
            </div>
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            N.º de solicitantes
            <select className={input} value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))}>
              {Array.from({ length: maxSolicitantes }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-[#00A87D]" checked={terminos} onChange={(e) => setTerminos(e.target.checked)} required />
            <span>
              Acepto los{" "}
              <Link href="/terminos-y-condiciones" target="_blank" className="font-semibold text-[#00A87D] underline">
                Términos y condiciones
              </Link>{" "}
              y la{" "}
              <Link href="/politica-de-privacidad" target="_blank" className="font-semibold text-[#00A87D] underline">
                Política de privacidad
              </Link>
              .
            </span>
          </label>

          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={cargando}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#0B1F3A] px-5 py-4 font-bold text-white transition hover:bg-[#162d52] disabled:opacity-60"
          >
            {cargando ? "Preparando pago seguro…" : `Continuar al pago de S/ ${total.toLocaleString("en-US")}`}
          </button>
        </form>
      ) : (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-black text-[#0B1F3A]">2. Pago seguro con Izipay</h2>
          <p className="mt-1 text-sm text-slate-600">Tarjeta de crédito o débito, Yape, Plin o QR.</p>
          {/* La librería de Izipay pinta aquí el formulario. React no debe tocar este bloque. */}
          <div className="mt-5 flex min-h-[320px] justify-center">
            <div className="kr-smart-form" kr-card-form-expanded="" kr-form-token={formToken ?? ""} />
          </div>
          {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        </section>
      )}

      <div className="space-y-2 text-center text-xs leading-5 text-slate-500">
        <p>El precio no incluye la tasa consular, que se paga directamente a la embajada o al gobierno correspondiente.</p>
        <p>Ninguna asesoría garantiza la aprobación. La decisión es exclusiva de la autoridad consular.</p>
        {producto.id === "adelanto" && <p>Servicio sujeto a disponibilidad del consulado. No se garantiza conseguir una fecha.</p>}
        <p>
          El cargo aparecerá en tu estado de cuenta como <span className="font-semibold">{descriptor}</span>. GoViaje no
          almacena datos de tu tarjeta.
        </p>
        <p>
          ¿Dudas antes de pagar?{" "}
          <WALink href={waAyuda} cta_position="bottom" service="auto" className="font-semibold text-[#25D366] hover:underline">
            Escríbenos por WhatsApp
          </WALink>
        </p>
      </div>
    </div>
  );
}

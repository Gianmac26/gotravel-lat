import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import WALink from "../../components/WALink";
import { EMPRESA } from "../../lib/empresa";
import { comprobanteValido, productoCheckout } from "../../lib/izipay-server";
import PurchaseTracker from "./PurchaseTracker";

export const metadata: Metadata = {
  title: "Pago confirmado | GoViaje",
  robots: { index: false, follow: false },
};

function uno(v: string | string[] | undefined): string {
  return typeof v === "string" ? v : "";
}

export default async function PagoExitoPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const orden = uno(sp.orden).slice(0, 40);
  const plan = uno(sp.plan);
  const total = Number(uno(sp.total));
  const valido = comprobanteValido(orden, total, plan, uno(sp.f));
  const producto = productoCheckout(plan);

  const waMsg = valido
    ? `Hola GoViaje, ya pagué la orden ${orden} (${producto?.label ?? plan}). Quiero iniciar mi trámite.`
    : `Hola GoViaje, acabo de intentar un pago en la web${orden ? ` (orden ${orden})` : ""}. ¿Me ayudan a confirmarlo?`;
  const waUrl = `${EMPRESA.whatsappHref}?text=${encodeURIComponent(waMsg)}`;

  return (
    <>
      {valido && <PurchaseTracker orderId={orden} plan={plan} total={total} />}
      <SiteHeader waEvent="customer_whatsapp_click" />
      <main className="flex min-h-[calc(100vh-200px)] flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mx-auto max-w-lg">
          {valido ? (
            <>
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#00C896]/10">
                <svg className="h-10 w-10 text-[#00C896]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h1 className="text-3xl font-black text-[#0B1F3A] md:text-4xl">¡Pago confirmado!</h1>
              <p className="mt-4 text-lg text-slate-600">
                Orden <strong className="text-[#0B1F3A]">{orden}</strong>
                {producto ? ` · ${producto.label}` : ""} · S/ {total.toLocaleString("en-US")}
              </p>
              <p className="mt-4 text-slate-600">
                Gracias por confiar en GoViaje. Escríbenos por WhatsApp con tu número de orden y un asesor inicia tu
                trámite. No necesitas enviar comprobante: ya tenemos tu pago registrado.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-black text-[#0B1F3A] md:text-4xl">Estamos verificando tu pago</h1>
              <p className="mt-4 text-slate-600">
                No pudimos confirmar el pago desde esta página. Si se realizó un cargo, escríbenos por WhatsApp y lo
                revisamos de inmediato.
              </p>
            </>
          )}

          <WALink
            href={waUrl}
            cta_position="middle"
            service="general"
            event="payment_proof_click"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-[#1fb855]"
          >
            Escribir por WhatsApp
          </WALink>

          <p className="mt-6 text-sm text-slate-500">
            También puedes escribirnos a{" "}
            <a href={`mailto:${EMPRESA.emailAtencion}`} className="text-[#00A87D] hover:underline">
              {EMPRESA.emailAtencion}
            </a>
            . <Link href="/" className="text-[#00A87D] hover:underline">Volver al inicio</Link>
          </p>
        </div>
      </main>
      <SiteFooter waEvent="customer_whatsapp_click" />
    </>
  );
}

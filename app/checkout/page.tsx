import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { PAYMENTS, IZIPAY_CHECKOUT_ENABLED } from "../lib/payments";
import { MAX_SOLICITANTES, izipayConfigured, productoCheckout } from "../lib/izipay-server";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = {
  title: "Pago seguro | GoViaje",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const plan = (await searchParams).plan;
  const producto = productoCheckout(typeof plan === "string" ? plan : null);
  if (!producto) redirect("/");

  // Checkout apagado o sin claves: el cliente sigue pagando con el link de Izipay del plan.
  if (!IZIPAY_CHECKOUT_ENABLED || !izipayConfigured()) {
    const url: string = PAYMENTS.izipay.links[producto.id].url;
    redirect(url.startsWith("https://") ? url : "/");
  }

  return (
    <>
      <SiteHeader />
      <main className="bg-[#F8FAFC] px-4 py-10 md:py-16">
        <div className="mx-auto max-w-xl">
          <p className="text-center font-bold text-[#00A87D]">Pago seguro</p>
          <h1 className="mt-2 text-center text-3xl font-black text-[#0B1F3A] md:text-4xl">Completa tu pago</h1>
          <p className="mt-3 text-center text-slate-600">
            Paga en línea con tarjeta, Yape, Plin o QR y empezamos tu trámite. Atención 100% online.
          </p>
          <CheckoutForm
            producto={{ id: producto.id, label: producto.label, amount: producto.amount }}
            maxSolicitantes={MAX_SOLICITANTES}
            descriptor={PAYMENTS.izipay.merchantDescriptor}
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

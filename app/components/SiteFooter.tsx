import Image from "next/image";
import Link from "next/link";
import WASectionLink from "./WASectionLink";
import { AVISO_NO_AFILIACION, EMPRESA } from "../lib/empresa";

function IconLibro({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
  );
}

export default function SiteFooter({
  waEvent = "whatsapp_click",
  notaMarca,
}: {
  waEvent?: string;
  /** Línea legal adicional bajo el copyright (solo la usa el home). */
  notaMarca?: string;
}) {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F1F5F9] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Marca */}
          <div className="sm:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight text-[#0B1F3A]" aria-label="GoViaje">
              Go<span className="text-[#00C896]">viaje</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Especialistas en gestión de visas de turismo. Asesoría profesional, honesta y 100% online para viajeros de Latinoamérica.
            </p>
            <address className="mt-2 space-y-0.5 text-xs not-italic leading-relaxed text-slate-500">
              <p>
                {EMPRESA.nombreComercial} · {EMPRESA.razonSocial} · RUC {EMPRESA.ruc}
              </p>
              <p>{EMPRESA.domicilio}</p>
              <p>
                <a href={`mailto:${EMPRESA.emailAtencion}`} className="transition hover:text-[#0B1F3A]">
                  {EMPRESA.emailAtencion}
                </a>{" "}
                · WhatsApp {EMPRESA.whatsapp}
              </p>
              <p>
                <a
                  href={EMPRESA.telefonoHref}
                  className="inline-flex items-center gap-1 transition hover:text-[#0B1F3A]"
                  aria-label={`Llamar al ${EMPRESA.telefono} (solo llamadas)`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                  Llamadas: {EMPRESA.telefono}
                </a>
              </p>
            </address>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=61580668796322"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-slate-600 transition hover:border-[#00C896]/30 hover:text-[#0B1F3A]"
                aria-label="Facebook"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/gotravel2.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-slate-600 transition hover:border-[#00C896]/30 hover:text-[#0B1F3A]"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0B1F3A]">Servicios</h3>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/visa-usa" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Visa USA nueva</Link></li>
              <li><Link href="/renovacion-visa-americana" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Renovación de visa USA</Link></li>
              <li><Link href="/adelanto-cita-visa-americana" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Adelanto de cita USA</Link></li>
              <li><Link href="/visa-canada" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Visa Canadá</Link></li>
              <li><Link href="/visa-estudiante-usa" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Visa de estudiante EE. UU.</Link></li>
              <li><Link href="/visa-trabajo-usa" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Visa de trabajo EE. UU.</Link></li>
              <li><Link href="/visa-estudiante-canada" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Permiso de estudio Canadá</Link></li>
              <li><Link href="/visa-trabajo-canada" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Permiso de trabajo Canadá</Link></li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[#0B1F3A]">Recursos</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/blog" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Blog / Guías</Link>
              </li>
              <li>
                <Link href="/#faq" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">FAQ</Link>
              </li>
              <li>
                <WASectionLink cta_position="bottom" event={waEvent} className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Contacto</WASectionLink>
              </li>
              <li>
                <Link href="/terminos-y-condiciones" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Términos y condiciones</Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad" className="text-sm text-slate-600 transition hover:text-[#0B1F3A]">Política de privacidad</Link>
              </li>
              <li>
                <Link href="/libro-de-reclamaciones" className="inline-flex items-center gap-1.5 text-sm text-slate-600 transition hover:text-[#0B1F3A]">
                  <IconLibro className="h-3.5 w-3.5" />
                  Libro de Reclamaciones
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Aviso de no afiliación */}
        <p id="aviso-no-afiliacion" className="mt-8 max-w-4xl scroll-mt-24 text-xs leading-relaxed text-slate-500">
          {AVISO_NO_AFILIACION}
        </p>

        {/* Aviso Indecopi */}
        <div className="mt-8 flex items-center gap-4">
          <Link href="/libro-de-reclamaciones">
            <Image
              src="/aviso-libro-reclamaciones.png"
              alt="Libro de Reclamaciones virtual disponible"
              width={130}
              height={184}
              className="rounded transition hover:opacity-80"
            />
          </Link>
          <p className="text-xs text-slate-400">
            Conforme a la Ley N° 29571 — Código de Protección y Defensa del Consumidor
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <span>
            © {new Date().getFullYear()} {EMPRESA.razonSocial} · RUC {EMPRESA.ruc} · No somos agencia de viajes.
            {notaMarca && <span className="mt-1 block">{notaMarca}</span>}
          </span>
          <span className="flex flex-wrap justify-center gap-4 sm:justify-start">
            <Link href="/terminos-y-condiciones" className="transition hover:text-[#0B1F3A]">Términos y condiciones</Link>
            <Link href="/politica-de-privacidad" className="transition hover:text-[#0B1F3A]">Política de privacidad</Link>
            <Link href="/libro-de-reclamaciones" className="inline-flex items-center gap-1 transition hover:text-[#0B1F3A]">
              <IconLibro className="h-3 w-3" />
              Libro de Reclamaciones
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { ADELANTO, EMPRESA, PLAZO_DEVOLUCION } from "../lib/empresa";
import WALink from "../components/WALink";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones del servicio de asesoría para visas de turismo de GoViaje (AMG COMUNICA S.A.C.). Planes, pagos, reembolsos y obligaciones de las partes.",
  alternates: { canonical: "https://goviaje.uk/terminos-y-condiciones" },
  robots: { index: true, follow: true },
};

const SECCIONES = [
  { id: "naturaleza", titulo: "1. Naturaleza del servicio" },
  { id: "planes", titulo: "2. Planes y alcance del servicio" },
  { id: "adelanto", titulo: "3. Adelanto de Cita" },
  { id: "pagos", titulo: "4. Pagos" },
  { id: "obligaciones", titulo: "5. Obligaciones del cliente" },
  { id: "reembolsos", titulo: "6. Reembolsos y cancelaciones" },
  { id: "plazos", titulo: "7. Plazos de atención" },
  { id: "datos", titulo: "8. Protección de datos personales" },
  { id: "libro", titulo: "9. Libro de Reclamaciones" },
  { id: "propiedad", titulo: "10. Propiedad intelectual, limitación de responsabilidad y fuerza mayor" },
  { id: "ley", titulo: "11. Ley aplicable y jurisdicción" },
  { id: "aceptacion", titulo: "12. Aceptación" },
] as const;

export default function TerminosYCondiciones() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-white text-slate-900">
        {/* ── Hero ── */}
        <section className="bg-[#0B1F3A] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Términos y Condiciones</h1>
            <p className="mt-3 text-sm text-slate-300">
              {EMPRESA.razonSocial} · RUC {EMPRESA.ruc}
            </p>
            <p className="mt-1 text-sm text-slate-400">Última actualización: diciembre de 2026</p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          {/* ── Aviso principal ── */}
          <div className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
            <p className="text-sm font-semibold text-amber-900">
              <strong>IMPORTANTE:</strong>{" "}
              <strong>
                La decisión de aprobación o rechazo de una visa corresponde exclusivamente a la autoridad
                consular (Estados Unidos) o al IRCC (Canadá). GoViaje no garantiza la aprobación de ninguna solicitud.
              </strong>{" "}
              Nuestro servicio consiste en asesoría y preparación de la solicitud, no en la obtención de resultados.
            </p>
          </div>

          {/* ── Índice ── */}
          <nav className="mb-10 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-5" aria-label="Índice">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#0B1F3A]">Contenido</p>
            <ol className="space-y-1.5">
              {SECCIONES.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-sm text-[#00A87D] underline-offset-2 hover:underline">
                    {s.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* ── Secciones ── */}
          <div className="space-y-12 text-sm leading-relaxed text-slate-700 sm:text-base">

            {/* 1 */}
            <section id="naturaleza" aria-labelledby="h-naturaleza">
              <h2 id="h-naturaleza" className="mb-4 text-xl font-bold text-[#0B1F3A]">1. Naturaleza del servicio</h2>
              <p>
                {EMPRESA.nombreComercial} ({EMPRESA.razonSocial}, RUC {EMPRESA.ruc}, domicilio en{" "}
                {EMPRESA.domicilio}) es una empresa privada especializada en asesoría migratoria para la
                preparación de solicitudes de visa de turismo, estudio y trabajo para Estados Unidos y Canadá. En las visas de estudio y trabajo, la admisión a la institución y la oferta de empleo las gestiona el cliente: GoViaje no consigue admisiones ni empleo.
              </p>
              <p className="mt-3">
                <strong>GoViaje NO es una embajada, consulado ni entidad de gobierno.</strong> No vendemos
                vuelos, hoteles, tours, paquetes turísticos ni seguros de viaje.
              </p>
              <p className="mt-3">
                Nuestro servicio comprende: evaluación de perfil, revisión documental, orientación sobre el
                proceso consular y acompañamiento durante la preparación de la solicitud. La atención es
                100 % online.
              </p>
              <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
                <strong>GoViaje actúa exclusivamente como empresa gestora y asesora.</strong> En ningún
                caso garantizamos la aprobación de una visa ni el resultado de ninguna solicitud. La
                decisión de conceder o denegar una visa corresponde de forma exclusiva al oficial consular
                del país de destino, conforme a su propia normativa y criterios de evaluación. Contratar
                nuestros servicios mejora la preparación de su expediente, pero no asegura un resultado
                favorable.
              </p>
            </section>

            {/* 2 */}
            <section id="planes" aria-labelledby="h-planes">
              <h2 id="h-planes" className="mb-4 text-xl font-bold text-[#0B1F3A]">2. Planes y alcance del servicio</h2>
              <p>Los planes de asesoría disponibles y su precio por solicitante son (el Adelanto de Cita, opcional, se describe en la sección 3):</p>

              <div className="mt-4 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F1F5F9] text-left text-xs font-semibold uppercase tracking-wide text-[#0B1F3A]">
                      <th className="px-4 py-3">Plan</th>
                      <th className="px-4 py-3">Precio (PEN)</th>
                      <th className="px-4 py-3">Incluye</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {[
                      {
                        plan: "Visa USA — Estándar",
                        precio: "S/ 250",
                        incluye: "Perfilado del cliente, asesoría en el llenado del DS-160, asesoría documental y acompañamiento en la creación del usuario IVR.",
                      },
                      {
                        plan: "Visa USA — Preferente",
                        precio: "S/ 350",
                        incluye: "Todo lo del plan Estándar + evaluación de tu caso por un asesor y acompañamiento en la programación de tu cita consular.",
                      },
                      {
                        plan: "Visa USA — Premium",
                        precio: "S/ 450",
                        incluye: "Todo lo del plan Preferente + preparación para la entrevista, preguntas frecuentes reales y descuento en adelanto de cita.",
                      },
                      {
                        plan: "Renovación Visa USA",
                        precio: "S/ 350",
                        incluye: "Evaluación de caso, asesoría en el llenado del DS-160, revisión de historial migratorio y checklist.",
                      },
                      {
                        plan: "Visa Canadá — Básico",
                        precio: "S/ 350",
                        incluye: "Evaluación del perfil del cliente, elaboración del itinerario, asesoría en el llenado del formulario, acompañamiento en la subida de documentos al portal y organización de sustentos de arraigo.",
                      },
                      {
                        plan: "Visa Canadá — Smart",
                        precio: "S/ 450",
                        incluye: "Todo lo del plan Básico + carta de intención en inglés, asesoría sobre la mejor estrategia para aplicar, acompañamiento en la creación del usuario IRCC, orientación para programar la toma de biométricos y soporte continuo.",
                      },
                      {
                        plan: "Visa Canadá — Premium",
                        precio: "S/ 550",
                        incluye: "Todo lo del plan Smart + acompañamiento en el seguimiento del envío y recojo del pasaporte, modelo optimizado de carta de invitación en inglés y re-solicitud sin nuevos honorarios si tu visa es negada (una vez; ver cláusula 2.1).",
                      },
                      {
                        plan: "Visa de Estudiante — Básico",
                        precio: "S/ 580",
                        incluye: "Evaluación del perfil y del plan de estudios, asesoría en el llenado del formulario (IRCC o DS-160), checklist documental y resolución de dudas por WhatsApp hasta presentar.",
                      },
                      {
                        plan: "Visa de Estudiante — Estándar",
                        precio: "S/ 780",
                        incluye: "Todo lo del servicio Básico + orientación para elegir institución y postular, revisión documental de fondos, patrocinio y arraigo, redacción de carta de explicación o plan de estudios, acompañamiento en la carga al portal o en el pago SEVIS y la cita, y soporte hasta la decisión.",
                      },
                      {
                        plan: "Visa de Estudiante — Premium",
                        precio: "S/ 1,180",
                        incluye: "Todo lo del servicio Estándar + simulacro de entrevista consular F-1, revisión de coherencia del perfil público y redes sociales, respuesta guiada a solicitudes de documentos adicionales y atención prioritaria.",
                      },
                      {
                        plan: "Visa de Trabajo — Básico",
                        precio: "S/ 690",
                        incluye: "Requiere oferta de empleo conseguida por el cliente. Evaluación de la oferta y de la ruta oficial, asesoría en el llenado del formulario (IRCC o DS-160), checklist documental y resolución de dudas por WhatsApp hasta presentar.",
                      },
                      {
                        plan: "Visa de Trabajo — Estándar",
                        precio: "S/ 980",
                        incluye: "Todo lo del servicio Básico + revisión documental completa (oferta, contrato, títulos y experiencia), verificación de señales de alerta en la oferta, redacción de carta de explicación, acompañamiento en la carga al portal o en el pago y la cita, y soporte hasta la decisión.",
                      },
                      {
                        plan: "Visa de Trabajo — Premium",
                        precio: "S/ 1,480",
                        incluye: "Todo lo del servicio Estándar + simulacro de entrevista consular, revisión final del expediente por el asesor principal, respuesta guiada a solicitudes de documentos adicionales y atención prioritaria. No incluye trámites del empleador (LMIA, petición I-129).",
                      },
                    ].map((row) => (
                      <tr key={row.plan} className="bg-white">
                        <td className="px-4 py-3 font-medium text-[#0B1F3A]">{row.plan}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-semibold">{row.precio}</td>
                        <td className="px-4 py-3 text-slate-600">{row.incluye}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4">
                Los precios son por solicitante. Los planes admiten hasta 6 solicitantes; el total es el precio
                unitario multiplicado por la cantidad de solicitantes.
              </p>
              <p className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] px-4 py-3 text-sm">
                <strong>Los precios NO incluyen</strong> la tasa consular (derechos MRV), biométricos ni
                ningún pago que se realice directamente a la embajada, consulado o al IRCC. Esos pagos son
                responsabilidad exclusiva del solicitante.
              </p>
              <p className="mt-3">
                El servicio inicia una vez confirmado el pago y recibida la información del cliente. GoViaje no
                garantiza aprobación. Una visa negada no da derecho a reembolso del servicio de asesoría ya prestado.
              </p>

              <p className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] px-4 py-3 text-sm">
                <strong>2.1 Re-solicitud sin nuevos honorarios (Plan Premium Canadá).</strong> Si la solicitud de
                visa del cliente del plan Premium Canadá es negada y el cliente decide volver a presentarla,
                GoViaje no cobra nuevos honorarios de asesoría por esa nueva presentación. Las tasas oficiales del
                Gobierno de Canadá (solicitud y biométricos, si corresponden) deben pagarse nuevamente por el
                cliente. Este beneficio no constituye garantía de aprobación. Este beneficio aplica una sola vez
                por cliente y por contrato. Debe utilizarse dentro de los 12 meses siguientes a la fecha de la
                negativa.
              </p>
            </section>

            {/* 3 */}
            <section id="adelanto" aria-labelledby="h-adelanto">
              <h2 id="h-adelanto" className="mb-4 text-xl font-bold text-[#0B1F3A]">3. Adelanto de Cita</h2>
              <p>
                El servicio de Adelanto de Cita (S/ 500 / USD 150) es un servicio adicional y opcional que
                no reemplaza ningún plan de asesoría. Consiste en el monitoreo de disponibilidad en el
                sistema oficial del consulado para encontrar una fecha anterior a la ya asignada. El
                monitoreo es automatizado y se realiza mediante VisaBot. {ADELANTO.proveedor}
              </p>
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <strong>Este servicio NO garantiza conseguir una fecha más próxima.</strong> El adelanto
                depende exclusivamente de la disponibilidad en el sistema consular, que está fuera del
                control de GoViaje.
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  Plazo de monitoreo activo: <strong>hasta 90 días calendario</strong> desde la
                  contratación, o hasta conseguir una fecha anterior a la original, lo que ocurra primero.
                  El servicio se considera cumplido cuando se agenda una fecha más próxima y se envía
                  la confirmación al cliente.
                </li>
                <li>
                  <strong>{ADELANTO.devolucion}</strong> El plazo del servicio es de 90 días calendario
                  desde la contratación.
                </li>
                <li>{ADELANTO.solicitud}</li>
                <li>
                  <strong>Si GoViaje no realiza el monitoreo activo durante el plazo acordado</strong>{" "}
                  (incumplimiento de nuestra parte): también corresponde el reembolso del{" "}
                  <strong>100 %</strong> del importe abonado, sin condiciones.
                </li>
              </ul>
            </section>

            {/* 4 */}
            <section id="pagos" aria-labelledby="h-pagos">
              <h2 id="h-pagos" className="mb-4 text-xl font-bold text-[#0B1F3A]">4. Pagos</h2>
              <p>GoViaje procesa pagos a través de las siguientes pasarelas:</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Izipay (soles peruanos — PEN):</strong> disponible para clientes en Perú. Acepta
                  tarjeta de crédito/débito, QR, Yape y Plin. El cargo aparecerá en tu estado de cuenta como{" "}
                  <strong>{EMPRESA.descriptorCobro}</strong>.
                </li>
                <li>
                  <strong>PayPal (dólares americanos — USD):</strong> disponible para clientes internacionales.
                  Los precios en USD incluyen la comisión internacional de PayPal; no se aplican recargos adicionales.
                </li>
              </ul>
              <p className="mt-3">
                GoViaje <strong>no almacena datos de tarjeta</strong>. El procesamiento es realizado
                íntegramente por las pasarelas de pago mencionadas, conforme a sus propios estándares de seguridad (PCI-DSS).
              </p>
              <p className="mt-3">
                El servicio inicia con el pago confirmado y el envío de la información requerida por parte del cliente.
              </p>
            </section>

            {/* 5 */}
            <section id="obligaciones" aria-labelledby="h-obligaciones">
              <h2 id="h-obligaciones" className="mb-4 text-xl font-bold text-[#0B1F3A]">5. Obligaciones del cliente</h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>Proporcionar información veraz, completa y actualizada. GoViaje no se responsabiliza por negativas o consecuencias derivadas de información falsa u omitida.</li>
                <li>Enviar la documentación requerida dentro de los plazos acordados.</li>
                <li>Asistir puntualmente a las citas consulares programadas.</li>
                <li>Notificar cualquier cambio en su situación migratoria, laboral o personal que sea relevante para el trámite.</li>
              </ul>
            </section>

            {/* 6 */}
            <section id="reembolsos" aria-labelledby="h-reembolsos">
              <h2 id="h-reembolsos" className="mb-4 text-xl font-bold text-[#0B1F3A]">6. Reembolsos y cancelaciones</h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Antes de iniciar el trabajo</strong> (sin ningún entregable trabajado): reembolso
                  del <strong>100 %</strong> del monto pagado.
                </li>
                <li>
                  <strong>Si GoViaje no entrega los entregables acordados</strong> (revisión documental,
                  formularios trabajados u orientación de entrevista) por causas imputables a GoViaje:
                  reembolso del <strong>100 %</strong> del monto pagado.
                </li>
                <li>
                  <strong>Si el servicio fue prestado íntegramente</strong> conforme a lo contratado, la
                  denegación de la visa por parte del oficial consular <strong>no da derecho a reembolso</strong>.
                  La decisión consular es ajena al control de GoViaje.
                </li>
                <li>
                  Plazo de devolución: {PLAZO_DEVOLUCION} La devolución se realiza por el mismo medio de
                  pago utilizado.
                </li>
                <li>
                  Antes de solicitar un contracargo bancario, el cliente debe presentar su reclamo a través
                  de los canales de atención de GoViaje o del Libro de Reclamaciones.
                </li>
              </ul>
            </section>

            {/* 7 */}
            <section id="plazos" aria-labelledby="h-plazos">
              <h2 id="h-plazos" className="mb-4 text-xl font-bold text-[#0B1F3A]">7. Plazos de atención</h2>
              <p>
                Los plazos de atención se informan al cliente al iniciar el servicio y dependen de que el
                cliente envíe su información y documentación completas y de la disponibilidad de los sistemas
                oficiales.
              </p>
            </section>

            {/* 8 */}
            <section id="datos" aria-labelledby="h-datos">
              <h2 id="h-datos" className="mb-4 text-xl font-bold text-[#0B1F3A]">8. Protección de datos personales</h2>
              <p>
                {EMPRESA.razonSocial} trata los datos personales de sus clientes conforme a la{" "}
                <strong>Ley N° 29733</strong> (Ley de Protección de Datos Personales del Perú) y su reglamento.
              </p>
              <p className="mt-3">
                Los datos recopilados (nombre, documento de identidad, teléfono, correo, situación laboral,
                datos de pasaporte y vínculos familiares cuando corresponda) se utilizan exclusivamente para
                brindar el servicio de asesoría contratado.
              </p>
              <p className="mt-3">
                Ejercicio de derechos ARCO (Acceso, Rectificación, Cancelación, Oposición):{" "}
                {EMPRESA.emailAtencion}.
              </p>
              <p className="mt-3">
                Consulta nuestra{" "}
                <Link href="/politica-de-privacidad" className="font-medium text-[#00A87D] underline-offset-2 hover:underline">
                  Política de Privacidad
                </Link>{" "}
                para mayor detalle.
              </p>
            </section>

            {/* 9 */}
            <section id="libro" aria-labelledby="h-libro">
              <h2 id="h-libro" className="mb-4 text-xl font-bold text-[#0B1F3A]">9. Libro de Reclamaciones</h2>
              <p>
                Conforme al Código de Protección y Defensa del Consumidor (Ley N° 29571), GoViaje cuenta
                con un Libro de Reclamaciones virtual disponible en:
              </p>
              <p className="mt-3">
                <Link
                  href="/libro-de-reclamaciones"
                  className="font-semibold text-[#00A87D] underline-offset-2 hover:underline"
                >
                  goviaje.uk/libro-de-reclamaciones
                </Link>
              </p>
              <p className="mt-3 text-sm text-slate-500">
                La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es
                requisito previo para interponer una denuncia ante el Indecopi. El proveedor responderá en
                un plazo no mayor a 15 días hábiles.
              </p>
            </section>

            {/* 10 */}
            <section id="propiedad" aria-labelledby="h-propiedad">
              <h2 id="h-propiedad" className="mb-4 text-xl font-bold text-[#0B1F3A]">
                10. Propiedad intelectual, limitación de responsabilidad y fuerza mayor
              </h2>
              <p>
                Todos los contenidos del sitio goviaje.uk (textos, diseños, marca) son propiedad de{" "}
                {EMPRESA.razonSocial} o sus licenciantes. Queda prohibida su reproducción sin autorización expresa.
              </p>
              <p className="mt-3">
                GoViaje no es responsable por: decisiones consulares, cambios en la normativa migratoria,
                cierres o restricciones de consulados, caídas de sistemas oficiales (el sistema consular del Departamento de Estado —CEAC/AIS—, IRCC, MRE) ni
                cualquier otra causa de fuerza mayor ajena a su control.
              </p>
            </section>

            {/* 11 */}
            <section id="ley" aria-labelledby="h-ley">
              <h2 id="h-ley" className="mb-4 text-xl font-bold text-[#0B1F3A]">11. Ley aplicable y jurisdicción</h2>
              <p>
                Estos términos se rigen por las leyes de la República del Perú. Para cualquier controversia,
                las partes se someten a los tribunales de{" "}
                <strong>{EMPRESA.ciudadJurisdiccion}</strong>,
                con renuncia a cualquier otro fuero que pudiera corresponderles.
              </p>
            </section>

            {/* 12 */}
            <section id="aceptacion" aria-labelledby="h-aceptacion">
              <h2 id="h-aceptacion" className="mb-4 text-xl font-bold text-[#0B1F3A]">12. Aceptación</h2>
              <p>
                Realizar un pago a través de Izipay, PayPal o cualquier link de pago de GoViaje implica la
                aceptación plena de estos Términos y Condiciones, así como de la{" "}
                <Link href="/politica-de-privacidad" className="font-medium text-[#00A87D] underline-offset-2 hover:underline">
                  Política de Privacidad
                </Link>.
              </p>
            </section>

            {/* Contacto */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9] p-6">
              <p className="font-semibold text-[#0B1F3A]">¿Tienes dudas sobre estos términos?</p>
              <p className="mt-2 text-sm text-slate-600">
                Escríbenos por{" "}
                <WALink
                  href={`${EMPRESA.whatsappHref}?text=Hola%20GoViaje,%20tengo%20una%20consulta%20sobre%20los%20t%C3%A9rminos%20del%20servicio`}
                  cta_position="middle"
                  service="general"
                  className="font-semibold text-[#0B1F3A] underline underline-offset-2"
                >
                  WhatsApp
                </WALink>{" "}
                o al correo de atención al cliente.{" "}
                <strong>
                  Aviso: un abogado debe revisar este texto antes de su publicación definitiva.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

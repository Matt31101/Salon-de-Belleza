import FadeContent from "@/components/react-bits/FadeContent/FadeContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OPENING_HOURS, SITE } from "@/data/site";

export function LocationSection() {
  return (
    <section id="contacto" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <FadeContent duration={0.65} threshold={0.12} once>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-5">
              <SectionHeading
                eyebrow="Horarios y ubicación"
                title="Te esperamos en Buceo"
                description={`${SITE.address}, ${SITE.neighborhood}.`}
              />

              <div className="rounded-3xl border border-line bg-cream/85 p-6">
                <h3 className="font-display text-xl font-medium text-ink">Horarios de atención</h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-4 border-b border-line pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-muted">{row.days}</dt>
                      <dd
                        className={`tabular-nums font-medium ${
                          row.isClosed ? "text-muted" : "text-pine"
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-3 text-sm">
                <h3 className="font-display text-xl font-medium text-ink">Contacto directo</h3>
                <ul className="space-y-2 text-muted">
                  <li>
                    WhatsApp:{" "}
                    <a
                      href={SITE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ink underline decoration-terracotta/70 underline-offset-4 hover:text-terracotta"
                    >
                      {SITE.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    Teléfono:{" "}
                    <a
                      href={SITE.phoneHref}
                      className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-terracotta"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    Email:{" "}
                    <a
                      href={SITE.emailHref}
                      className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-terracotta"
                    >
                      {SITE.email}
                    </a>
                  </li>
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                  >
                    Escribir por WhatsApp
                  </a>
                  <a
                    href={SITE.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-pine hover:text-pine"
                  >
                    Abrir en Google Maps
                  </a>
                </div>

                <div className="space-y-2 border-t border-line pt-4">
                  <h3 className="font-display text-lg font-medium text-ink">Comodidades y pagos</h3>
                  <ul className="flex flex-wrap gap-2 text-xs font-medium">
                    {[
                      "Wi-Fi gratis",
                      "Ambiente climatizado",
                      "Efectivo",
                      "Transferencia",
                      "Mercado Pago",
                      "Español · Inglés · Portugués",
                    ].map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-sage/60 px-3 py-1.5 text-pine"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-line bg-cream/50">
                <iframe
                  title="Mapa de ubicación de Maira Estilista en Buceo, Montevideo"
                  src={SITE.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[340px] w-full border-0 sm:h-[440px]"
                />
              </div>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

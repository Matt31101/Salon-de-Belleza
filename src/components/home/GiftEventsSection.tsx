import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildWhatsAppUrl } from "@/data/site";

const EVENT_TAGS = ["Novias", "Madrinas", "Quinceañeras", "Egresadas"];

export function GiftEventsSection() {
  return (
    <section id="gift-cards" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Gift cards y eventos"
          title="Para regalar o para brillar en un día especial"
          description="Un detalle que se disfruta: elegí un servicio para regalar o armá un combo a medida para tu evento."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-3xl bg-pine p-6 text-cream sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-terracotta/30"
            />

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-cream/60">
              Gift card
            </p>
            <h3 className="mt-3 max-w-md font-display text-3xl font-normal leading-[1.1] tracking-tight text-cream sm:text-4xl">
              Regalá un momento de bienestar
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/75">
              Color, manos, pestañas o un combo completo. Elegí el servicio o el monto y nosotros
              nos encargamos de que el regalo llegue listo para disfrutar.
            </p>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-cream/60">
                <span>Maira Estilista</span>
                <span>Gift Card</span>
              </div>
              <p className="mt-3 font-display text-2xl text-cream">Un regalo para vos</p>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-[11px] text-cream/60">
                <span>Buceo, Montevideo</span>
                <span>Con agenda previa</span>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl("Hola Maira, quiero consultar por una gift card")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
            >
              Consultar gift card
            </a>
          </article>

          <article className="flex flex-col justify-between rounded-3xl border border-line bg-cream/95 p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-terracotta">
                Novias y eventos
              </p>
              <h3 className="mt-3 max-w-md font-display text-3xl font-normal leading-[1.1] tracking-tight text-ink sm:text-4xl">
                Tu look para un día que se recuerda
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                Coordinamos peinado, color, manos y pestañas en una agenda pensada para que llegues
                tranquila y salgas impecable. También recibimos a tu grupo.
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {EVENT_TAGS.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line bg-sage/60 px-3 py-1.5 text-xs font-medium text-pine"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hola Maira, quiero armar un combo para un evento (novia, madrina, quinceañera o egresada)"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[48px] items-center justify-center self-start rounded-full border border-ink px-6 text-sm font-medium text-ink transition-colors hover:border-pine hover:bg-pine hover:text-cream"
            >
              Armar mi combo
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

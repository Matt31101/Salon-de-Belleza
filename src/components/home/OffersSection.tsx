import Link from "next/link";
import FadeContent from "@/components/react-bits/FadeContent/FadeContent";
import { MONDAY_TO_WEDNESDAY_OFFERS } from "@/data/prices";
import { buildWhatsAppUrl } from "@/data/site";

export function OffersSection() {
  return (
    <section id="ofertas" className="border-t border-line bg-sand/55 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <FadeContent duration={0.7} threshold={0.15} once>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-3">
              <p className="text-sm font-medium text-terracotta">Promociones de lunes a miércoles</p>
              <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-normal leading-[1.1] tracking-tight text-ink">
                Combos pensados para empezar la semana
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Valores vigentes los lunes, martes y miércoles con agenda previa.
              </p>
            </div>
            <Link
              href="/lista-de-precios"
              className="inline-flex min-h-[44px] items-center self-start rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Ver lista completa
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {MONDAY_TO_WEDNESDAY_OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col justify-between rounded-3xl border border-line bg-cream p-6 shadow-xs sm:p-7"
              >
                <div className="space-y-3">
                  <span className="inline-flex rounded-full bg-sand px-3 py-1 text-xs font-medium text-ink">
                    {offer.daysLabel}
                  </span>
                  <h3 className="font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
                    {offer.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{offer.description}</p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <p className="font-display text-2xl font-medium tabular-nums text-ink">
                    {offer.priceLabel}
                  </p>
                  <a
                    href={buildWhatsAppUrl(`Hola Maira, quiero agendar la promo: ${offer.title} (${offer.priceLabel})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-4 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                  >
                    Agendar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

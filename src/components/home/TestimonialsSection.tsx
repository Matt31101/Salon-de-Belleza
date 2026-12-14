import FadeContent from "@/components/react-bits/FadeContent/FadeContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GOOGLE_RATING, TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="opiniones" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Opiniones"
            title="Lo que dicen quienes nos eligen"
            description="La confianza de nuestras clientas es el mejor resultado. Estas son algunas de las experiencias que nos dejaron."
          />

          <a
            href={GOOGLE_RATING.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 self-start rounded-3xl border border-line bg-cream/85 px-5 py-4 transition-colors hover:border-pine sm:self-auto"
          >
            <span className="font-display text-4xl font-medium leading-none text-pine">
              {GOOGLE_RATING.score}
            </span>
            <span className="space-y-1">
              <span className="block text-sm font-medium text-ink">en {GOOGLE_RATING.platform}</span>
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <span aria-hidden="true" className="tracking-[0.15em] text-terracotta">
                  ★★★★★
                </span>
                Ver opiniones ↗
              </span>
            </span>
          </a>
        </div>

        <FadeContent duration={0.7} threshold={0.1} once>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((testimonial, index) => {
              const featured = index === 0;
              return (
                <figure
                  key={testimonial.id}
                  className={`flex flex-col justify-between rounded-3xl p-6 ${
                    featured
                      ? "border border-pine/20 bg-pine text-cream"
                      : "border border-line bg-cream/85"
                  }`}
                >
                  <div>
                    <div
                      aria-label="5 de 5 estrellas"
                      className={`text-sm tracking-[0.18em] ${
                        featured ? "text-[#e9a887]" : "text-terracotta"
                      }`}
                    >
                      ★★★★★
                    </div>
                    <blockquote
                      className={`mt-4 text-pretty ${
                        featured
                          ? "font-display text-lg leading-relaxed text-cream sm:text-xl"
                          : "text-sm leading-relaxed text-ink"
                      }`}
                    >
                      “{testimonial.quote}”
                    </blockquote>
                  </div>

                  <figcaption
                    className={`mt-6 flex items-center gap-3 border-t pt-4 ${
                      featured ? "border-white/15" : "border-line"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                        featured ? "bg-terracotta text-white" : "bg-pine text-cream"
                      }`}
                    >
                      {testimonial.name.slice(0, 1)}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block truncate text-sm font-medium ${
                          featured ? "text-cream" : "text-ink"
                        }`}
                      >
                        {testimonial.name}
                      </span>
                      <span
                        className={`block truncate text-xs ${
                          featured ? "text-cream/70" : "text-muted"
                        }`}
                      >
                        {testimonial.service}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </FadeContent>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <a
            href={GOOGLE_RATING.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-terracotta/60 underline-offset-4 transition-colors hover:text-terracotta"
          >
            Ver reseñas en Google ↗
          </a>
          <a
            href="https://instagram.com/mairaestilista"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-terracotta/60 underline-offset-4 transition-colors hover:text-terracotta"
          >
            @mairaestilista en Instagram ↗
          </a>
          <span>Opiniones reales compartidas por nuestras clientas.</span>
        </div>
      </div>
    </section>
  );
}

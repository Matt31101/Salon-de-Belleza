import { HOME_FAQ } from "@/data/faq";
import { SITE } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section id="preguntas" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Todo lo que necesitás saber antes de venir"
            description="Si te queda alguna duda, escribinos y te respondemos personalmente."
          />

          <div className="rounded-3xl border border-line bg-cream/85 p-6">
            <p className="font-display text-xl font-medium text-ink">¿Tenés otra duda?</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Coordinamos turnos y consultas por WhatsApp de lunes a sábado, en el horario del salón.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
              >
                Escribir por WhatsApp
              </a>
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-pine hover:text-pine"
              >
                Llamar al {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-line rounded-3xl border border-line bg-cream/85 px-5 sm:px-7">
            {HOME_FAQ.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-cream text-pine transition-transform duration-300"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-10 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

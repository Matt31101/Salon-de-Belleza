import Image from "next/image";
import Link from "next/link";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack/ScrollStack";
import { HOME_SERVICE_STACK } from "@/data/services";

export function ServicesStackSection() {
  return (
    <section id="servicios" className="border-t border-line bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-sm font-medium text-terracotta">Servicios</p>
            <h2 className="font-display text-[clamp(1.85rem,4vw,2.85rem)] font-normal leading-[1.1] tracking-tight text-ink">
              Todo tu cuidado personal en el mismo salón
            </h2>
          </div>
          <Link
            href="/nuestros-servicios"
            className="inline-flex min-h-[44px] items-center self-start rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-sand/50"
          >
            Ver detalle de servicios
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl">
        <ScrollStack
          useWindowScroll
          itemDistance={48}
          itemStackDistance={20}
          stackPosition="16%"
          itemScale={0.035}
          baseScale={0.86}
          dimAmount={0.08}
          holdDistance={120}
          smoothScroll={false}
        >
          {HOME_SERVICE_STACK.map((card) => (
            <ScrollStackItem
              key={card.id}
              itemClassName="!h-auto min-h-[20rem] !rounded-3xl border border-line !p-6 sm:!p-9"
              style={{
                background: "#FAF7F2",
                color: "#1F1B18",
                boxShadow: "0 10px 30px -18px rgba(31, 27, 24, 0.14)",
              }}
            >
              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                <div className="space-y-4 md:col-span-7">
                  <div className="flex items-center gap-3 text-xs font-medium text-muted">
                    <span className="tabular-nums text-terracotta">{card.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{card.startingPrice}</span>
                  </div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-base">{card.summary}</p>
                  <ul className="space-y-1.5 border-t border-line/80 pt-3 text-sm text-ink">
                    {card.highlights.map((highlight) => (
                      <li key={highlight} className="tabular-nums">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="#agenda"
                      className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                    >
                      Agendar turno
                    </a>
                    <Link
                      href="/lista-de-precios"
                      className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:bg-sand/60"
                    >
                      Ver precios
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-sand/50 sm:aspect-[4/4]">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

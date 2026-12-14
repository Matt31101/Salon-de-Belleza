import Image from "next/image";
import Link from "next/link";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack/ScrollStack";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_SERVICE_STACK } from "@/data/services";

export function ServicesStackSection() {
  return (
    <section id="servicios" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Servicios"
            title="Todo tu cuidado personal en el mismo salón"
          />
          <Link prefetch={false}
            href="/nuestros-servicios"
            className="inline-flex min-h-[44px] items-center self-start rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-pine hover:text-pine"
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
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                    <span className="tabular-nums font-display text-sm text-terracotta">
                      {card.index}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-sage px-3 py-1 text-xs font-medium text-pine">
                      {card.startingPrice}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-base">{card.summary}</p>
                  <ul className="space-y-1.5 border-t border-line/80 pt-3 text-sm text-ink">
                    {card.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 tabular-nums">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terracotta" />
                        <span>{highlight}</span>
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
                    <Link prefetch={false}
                      href="/lista-de-precios"
                      className="inline-flex min-h-[44px] items-center rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-pine hover:bg-sage/60 hover:text-pine"
                    >
                      Ver precios
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sand/30 sm:aspect-[4/4]">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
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

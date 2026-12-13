import Image from "next/image";
import Link from "next/link";
import FadeContent from "@/components/react-bits/FadeContent/FadeContent";
import { DETAILED_SERVICES, HOME_SERVICE_STACK } from "@/data/services";
import { buildWhatsAppUrl } from "@/data/site";

export function ServicesCatalog() {
  const categories = HOME_SERVICE_STACK.map((cat) => ({
    ...cat,
    items: DETAILED_SERVICES.filter((item) => item.category === cat.title),
  }));

  return (
    <div className="pb-20 pt-28 sm:pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium text-terracotta">Nuestros servicios</p>
          <h1 className="font-display text-[clamp(2.1rem,5vw,3.5rem)] font-normal leading-[1.08] tracking-tight text-ink">
            Estética integral unisex en Buceo
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Atendemos con agenda previa para dedicarte el tiempo justo en cada servicio, desde corte y color hasta podología y tratamientos faciales y corporales.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-cream px-4 text-sm font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 space-y-16">
          {categories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-heading`}
              className="scroll-mt-28 border-t border-line pt-12"
            >
              <FadeContent duration={0.6} threshold={0.1} once>
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-4">
                    <span className="text-xs font-medium tabular-nums text-terracotta">
                      {category.index} · {category.startingPrice}
                    </span>
                    <h2
                      id={`${category.id}-heading`}
                      className="font-display text-3xl font-normal tracking-tight text-ink"
                    >
                      {category.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted">{category.summary}</p>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-sand/50">
                      <Image
                        src={category.imageSrc}
                        alt={category.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <Link
                        href="/#agenda"
                        className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                      >
                        Agendar turno
                      </Link>
                      <Link
                        href="/lista-de-precios"
                        className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
                      >
                        Ver precios
                      </Link>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                    {category.items.map((service) => (
                      <article
                        key={service.id}
                        className="flex flex-col justify-between rounded-3xl border border-line bg-sand/35 p-6"
                      >
                        <div className="space-y-2.5">
                          {service.badge && (
                            <span className="inline-flex rounded-full bg-cream px-3 py-1 text-xs font-medium text-terracotta">
                              {service.badge}
                            </span>
                          )}
                          <h3 className="font-display text-xl font-medium text-ink">
                            {service.name}
                          </h3>
                          <p className="text-sm leading-relaxed text-muted">
                            {service.description}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-line/80 pt-3">
                          <a
                            href={buildWhatsAppUrl(
                              `Hola Maira, quiero consultar o agendar por ${service.name}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center text-sm font-medium text-terracotta underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-terracotta-hover"
                          >
                            Consultar por WhatsApp →
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </FadeContent>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

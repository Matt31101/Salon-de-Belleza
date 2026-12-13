import Image from "next/image";
import Link from "next/link";
import BlurText from "@/components/react-bits/BlurText/BlurText";
import { SITE } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center pb-14 pt-28 sm:pb-20 sm:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="text-sm font-medium text-terracotta">
            {SITE.subtitle} · {SITE.neighborhood}
          </p>

          <h1 className="sr-only">Vení a crear tu estilo con nosotros</h1>
          <div
            aria-hidden="true"
            className="font-display text-[clamp(2.35rem,6.4vw,4.35rem)] font-normal leading-[1.05] tracking-[-0.02em] text-ink"
          >
            <BlurText
              text="Vení a crear tu estilo con nosotros"
              trigger="load"
              animateBy="words"
              direction="bottom"
              delay={65}
              stepDuration={0.32}
              blur={8}
              distance={24}
              className="font-display"
            />
          </div>

          <p className="max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
            Belleza integral en Buceo, Montevideo. Peluquería, tratamientos capilares, uñas, podología y estética en un solo lugar, con atención personalizada.
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-terracotta px-7 text-base font-medium text-white transition-colors hover:bg-terracotta-hover"
            >
              Agendar por WhatsApp
            </a>
            <Link
              href="/lista-de-precios"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-line bg-cream px-7 text-base font-medium text-ink transition-colors hover:border-ink hover:bg-sand/50"
            >
              Ver precios
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted">
            <a
              href="#agenda"
              className="font-medium text-ink underline decoration-terracotta/60 underline-offset-4 transition-colors hover:text-terracotta"
            >
              Ver calendario y turnos disponibles ↓
            </a>
            <span>{SITE.address}</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-line bg-sand/40 p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sand sm:aspect-[4/4] lg:aspect-[4/5]">
              <Image
                src="/images/hero-salon.jpg"
                alt="Clienta frente al espejo en un salón de belleza cálido con herramientas de peluquería"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import ScrollExpand from "@/components/react-bits/ScrollExpand/ScrollExpand";
import { buildWhatsAppUrl } from "@/data/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ScrollMomentSection() {
  return (
    <section id="momento" className="bg-transparent">
      <ScrollExpand
        useWindowScroll
        src={`${basePath}/images/gallery-salon.jpg`}
        alt="Lavado capilar relajante en la bacha del salón de Maira Estilista"
        title="Tu momento"
        scrollHint="Seguí bajando"
        startWidth={58}
        startHeight={64}
        startRadius={28}
        endRadius={0}
        mediaZoom={1.35}
        scrollDistance={0.8}
        holdDistance={0.15}
        smoothing={0.12}
        overlayScrim={0.55}
        className="hidden sm:block"
      >
        <div className="max-w-2xl space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-cream/70">
            El salón
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-normal leading-[1.05] tracking-tight text-cream">
            Un rato para vos, con el detalle que merecés
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            Desde el lavado hasta el último detalle de tu mirada: un espacio cálido en Buceo para
            bajar un cambio y salir renovada.
          </p>
          <a
            href={buildWhatsAppUrl("Hola Maira, quiero reservar mi turno")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-terracotta px-7 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
          >
            Reservar mi turno
          </a>
        </div>
      </ScrollExpand>

      <div className="relative overflow-hidden px-5 py-16 sm:hidden">
        <div className="relative overflow-hidden rounded-3xl">
          <Image
            src="/images/gallery-salon.jpg"
            alt="Lavado capilar relajante en la bacha del salón de Maira Estilista"
            width={900}
            height={1100}
            sizes="100vw"
            className="h-[22rem] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/40 to-transparent" />
        </div>
        <div className="-mt-24 space-y-4 px-2 pb-2 text-ink">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-pine">El salón</p>
          <h2 className="font-display text-3xl font-normal leading-[1.08] tracking-tight">
            Un rato para vos, con el detalle que merecés
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Desde el lavado hasta el último detalle de tu mirada: un espacio cálido en Buceo para
            bajar un cambio y salir renovada.
          </p>
          <a
            href={buildWhatsAppUrl("Hola Maira, quiero reservar mi turno")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
          >
            Reservar mi turno
          </a>
        </div>
      </div>
    </section>
  );
}

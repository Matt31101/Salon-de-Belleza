import Link from "next/link";
import BlurText from "@/components/react-bits/BlurText/BlurText";
import GlareHover from "@/components/react-bits/GlareHover/GlareHover";
import Magnet from "@/components/react-bits/Magnet/Magnet";
import SpinGallery, {
  type SpinGalleryPhoto,
} from "@/components/gallery/SpinGallery";
import { SITE } from "@/data/site";

const GALLERY_PHOTOS: SpinGalleryPhoto[] = [
  { src: "/images/gallery-color.jpg", alt: "Corte de precisión con tijera" },
  { src: "/images/service-peluqueria.jpg", alt: "Brushing profesional en el salón" },
  { src: "/images/service-capilares.jpg", alt: "Tratamiento capilar y peinado" },
  { src: "/images/service-unas.jpg", alt: "Manicura con esmaltado natural" },
  { src: "/images/gallery-unas.jpg", alt: "Podología y estética de pies" },
  { src: "/images/service-depilacion.jpg", alt: "Depilación descartable" },
  { src: "/images/service-faciales.jpg", alt: "Tratamiento facial y corporal" },
  { src: "/images/gallery-salon.jpg", alt: "Lavado capilar en el salón" },
  { src: "/images/gallery-mirada.jpg", alt: "Colocación de pestañas en ramilletes" },
  { src: "/images/service-cejas.jpg", alt: "Diseño y perfilado de cejas" },
];

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-8 pt-24 sm:pb-10 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_34%,rgba(250,247,242,0.45)_0%,rgba(250,247,242,0.16)_46%,rgba(250,247,242,0)_76%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-cream/70 via-cream/30 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl px-5">
        <div className="mx-auto max-w-4xl">
          <SpinGallery
            photos={GALLERY_PHOTOS}
            brand="Maira Estilista"
            eyebrow="Estética integral"
            location="Buceo · Montevideo"
            speed={5.5}
            radius={280}
            tilt={20}
            className="h-[330px] sm:h-[360px] lg:h-[380px]"
          />
        </div>

        <div className="mx-auto mt-1 max-w-3xl text-center sm:mt-2">
          <p className="flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-pine sm:text-[11px]">
            <span aria-hidden="true" className="h-px w-7 bg-pine/45" />
            {SITE.subtitle} · {SITE.neighborhood}
            <span aria-hidden="true" className="h-px w-7 bg-pine/45" />
          </p>

          <h1 className="sr-only">Vení a crear tu estilo con nosotros</h1>
          <div
            aria-hidden="true"
            className="mt-2 font-display text-[clamp(2.05rem,4vw,3.1rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink"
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

          <p className="mx-auto mt-2 max-w-xl text-pretty text-base leading-relaxed text-muted">
            Peluquería, color, uñas, podología y estética facial en un mismo lugar, con atención
            personalizada y agenda previa en Buceo.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.16em] text-muted tabular-nums">
            <span>15 años de trayectoria</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-terracotta/70" />
            <span>Podología avalada por el M.S.P.</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-terracotta/70" />
            <span>Agenda previa</span>
          </div>

          <div className="mt-5 flex flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-2.5 sm:flex-row">
              <Magnet padding={45} magnetStrength={5} maxOffset={5} wrapperClassName="inline-block">
                <GlareHover
                  borderRadius="9999px"
                  glareColor="#ffe1c9"
                  glareOpacity={0.42}
                  glareSize={50}
                  softness={0.7}
                  rimGlint={false}
                  className="p-0"
                >
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-terracotta px-7 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                  >
                    Agendar por WhatsApp
                  </a>
                </GlareHover>
              </Magnet>

              <Link prefetch={false}
                href="/lista-de-precios"
                className="inline-flex min-h-[46px] items-center justify-center gap-3 rounded-full border border-ink/20 bg-cream/70 px-6 text-sm font-medium text-ink transition-colors hover:border-pine hover:bg-cream hover:text-pine"
              >
                Ver lista de precios
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted tabular-nums">
              <a
                href="#agenda"
                className="font-medium text-ink underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-terracotta"
              >
                Calendario de turnos
              </a>
              <a
                href="#opiniones"
                className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-terracotta"
              >
                <span aria-hidden="true" className="tracking-[0.1em] text-terracotta">
                  ★★★★★
                </span>
                4.9 en Google
              </a>
              <a
                href={SITE.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 transition-colors hover:text-pine"
              >
                {SITE.address}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

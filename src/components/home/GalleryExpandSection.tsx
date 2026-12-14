import AccordionGallery from "@/components/react-bits/AccordionGallery/AccordionGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_CARDS } from "@/data/gallery";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function GalleryExpandSection() {
  return (
    <section id="galeria" className="border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Galería"
            title="Cada detalle pensado para tu bienestar"
            description="Pasá el cursor o tocá cada imagen para descubrir el espacio y los servicios."
          />
          <p className="hidden text-sm text-muted sm:block">
            {GALLERY_CARDS.length} momentos del salón
          </p>
        </div>

        <div className="mt-10">
          <AccordionGallery
            items={GALLERY_CARDS.map((card) => ({
              image: `${basePath}${card.imageSrc}`,
              label: `${card.category} · ${card.title}`,
              alt: card.imageAlt,
            }))}
            defaultIndex={0}
            height={470}
            gap={12}
            radius={24}
            expandRatio={0.5}
            accentColor="#B4532A"
            overlayColor="#123C36"
            textColor="#FAF7F2"
            trigger="hover"
            grayscale={false}
            parallax={0.6}
            tilt={6}
            duration={0.65}
            ease="power3.out"
          />
        </div>
      </div>
    </section>
  );
}

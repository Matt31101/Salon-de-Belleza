"use client";

import Image from "next/image";
import { useState } from "react";
import { GALLERY_CARDS } from "@/data/gallery";

export function GalleryExpandSection() {
  const [expandedId, setExpandedId] = useState<string>(GALLERY_CARDS[0]?.id ?? "");

  return (
    <section id="galeria" className="border-t border-line bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-xl space-y-3">
          <p className="text-sm font-medium text-terracotta">Galería</p>
          <h2 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-normal leading-[1.1] tracking-tight text-ink">
            Cada detalle pensado para tu bienestar
          </h2>
          <p className="text-base leading-relaxed text-muted">
            Tocá cualquier tarjeta para ampliarla y ver el servicio en detalle.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 md:h-[440px] md:flex-row">
          {GALLERY_CARDS.map((card) => {
            const isExpanded = expandedId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedId(card.id)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-sand/45 p-4 text-left transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-terracotta sm:p-5 ${
                  isExpanded
                    ? "min-h-[340px] md:flex-[2.4]"
                    : "min-h-[170px] hover:bg-sand/75 md:flex-1"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-ink">
                    {card.category}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {isExpanded ? "Abierta" : "Tocar para ver"}
                  </span>
                </div>

                <div
                  className={`relative my-3 w-full flex-1 overflow-hidden rounded-2xl bg-sand transition-all duration-300 ${
                    isExpanded ? "min-h-[200px] md:min-h-[240px]" : "min-h-[96px]"
                  }`}
                >
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl font-medium text-ink">{card.title}</h3>
                  {isExpanded && (
                    <p className="text-sm leading-relaxed text-muted">{card.caption}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

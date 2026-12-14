"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BlurText from "@/components/react-bits/BlurText/BlurText";
import {
  MONDAY_TO_WEDNESDAY_OFFERS,
  PRICE_CATEGORIES,
  PRICE_ITEMS,
} from "@/data/prices";
import { buildWhatsAppUrl, SITE } from "@/data/site";

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function PriceListExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todas");

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());
    return PRICE_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "Todas" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = normalizeText(
        `${item.name} ${item.category} ${item.note ?? ""} ${item.priceLabel}`
      );
      return haystack.includes(normalizedQuery);
    });
  }, [query, selectedCategory]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, typeof filteredItems>();
    for (const item of filteredItems) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  return (
    <div className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-36">
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="flex items-center gap-2.5 text-sm font-medium text-pine">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-pine" />
              Lista de precios
            </p>
            <h1 className="sr-only">Valores en pesos uruguayos</h1>
            <div
              aria-hidden="true"
              className="font-display text-[clamp(2.1rem,5vw,3.5rem)] font-normal leading-[1.08] tracking-tight text-ink"
            >
              <BlurText
                text="Valores en pesos uruguayos"
                trigger="load"
                animateBy="words"
                direction="bottom"
                delay={60}
                stepDuration={0.3}
                blur={7}
                distance={20}
                className="font-display"
              />
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Buscá el servicio que necesitás o filtrá por categoría. Todos los turnos se coordinan con agenda previa.
            </p>
            <a
              href={SITE.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted transition-colors hover:text-terracotta"
            >
              <span aria-hidden="true" className="tracking-[0.12em] text-terracotta">
                ★★★★★
              </span>
              <span className="font-medium text-ink">4.9 en Google</span>
              <span aria-hidden="true">·</span>
              <span>15 años creando belleza en Buceo</span>
            </a>
          </div>

          <Link prefetch={false}
            href="/#agenda"
            className="inline-flex min-h-[48px] items-center justify-center self-start rounded-full bg-terracotta px-6 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
          >
            Agendar día y hora
          </Link>
        </div>

        {/* Ofertas lunes a miércoles */}
        <section
          aria-labelledby="offers-heading"
          className="mt-10 rounded-3xl border border-line bg-cream/85 p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="offers-heading" className="font-display text-2xl font-medium text-ink">
              Ofertas de lunes a miércoles
            </h2>
            <span className="text-xs font-medium text-terracotta">Con agenda previa</span>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {MONDAY_TO_WEDNESDAY_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-cream p-5"
              >
                <div>
                  <p className="font-medium text-ink">{offer.title}</p>
                  <p className="mt-1 text-xs text-muted">{offer.description}</p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <span className="font-display text-xl font-medium tabular-nums text-pine">
                    {offer.priceLabel}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Maira, quiero agendar la promo de lunes a miércoles: ${offer.title} (${offer.priceLabel}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center rounded-full bg-terracotta px-4 text-xs font-medium text-white transition-colors hover:bg-terracotta-hover"
                  >
                    Agendar
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Buscador y filtros */}
        <div className="mt-10 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <label htmlFor="price-search" className="sr-only">
                Buscar servicio o tratamiento
              </label>
              <input
                id="price-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar servicio (ej: balayage, podología, depilación, corte...)"
                className="min-h-[48px] w-full rounded-full border border-line bg-cream px-5 text-sm text-ink placeholder:text-muted/70 focus:border-terracotta"
              />
            </div>

            {(query || selectedCategory !== "Todas") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("Todas");
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-line bg-cream px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrar precios por categoría"
            className="flex flex-wrap gap-2"
          >
            {PRICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-medium transition-colors ${
                    active
                      ? "border-terracotta bg-terracotta text-white"
                      : "border-line bg-cream text-ink hover:border-terracotta hover:bg-sand/40"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Resultados */}
        <div className="mt-10 space-y-10" aria-live="polite">
          {groupedByCategory.length === 0 ? (
            <div className="rounded-3xl border border-line bg-cream/80 p-8 text-center">
              <p className="font-display text-xl text-ink">
                No encontramos servicios que coincidan con &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-muted">
                Probá buscando otra palabra o limpiá los filtros para ver toda la lista.
              </p>
            </div>
          ) : (
            groupedByCategory.map(([category, items]) => (
              <section key={category} aria-label={category} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-line pb-2.5">
                  <h2 className="font-display text-2xl font-medium text-ink">{category}</h2>
                  <span className="text-xs tabular-nums text-muted">
                    {items.length} {items.length === 1 ? "opción" : "opciones"}
                  </span>
                </div>

                <ul className="divide-y divide-line rounded-3xl border border-line bg-cream">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    >
                      <div className="space-y-0.5">
                        <p className="text-base font-medium text-ink">{item.name}</p>
                        {item.note && (
                          <p className="text-xs font-medium text-terracotta">{item.note}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <span className="font-display text-xl font-medium tabular-nums text-ink">
                          {item.priceLabel}
                        </span>
                        <a
                          href={buildWhatsAppUrl(
                            `Hola Maira, quiero agendar ${item.name} (${item.priceLabel}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center rounded-full border border-line px-4 text-xs font-medium text-ink transition-colors hover:border-terracotta hover:bg-terracotta hover:text-white"
                        >
                          Agendar
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

import { SITE } from "@/data/site";

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  quote: string;
}

export const GOOGLE_RATING = {
  score: "4.9",
  platform: "Google",
  url: SITE.mapExternalUrl,
} as const;

/**
 * Opiniones reales publicadas por clientas en mairaestilista.com/opiniones.
 * Se mantienen textuales (con ajustes mínimos de puntuación).
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "olga",
    name: "Olga",
    service: "Podología y corte",
    quote:
      "Destaco la pedicuría: me solucionó un problema de uña encarnada. También me corté el cabello y entendió a la perfección mi pedido. Súper contenta.",
  },
  {
    id: "mariella",
    name: "Mariella y familia",
    service: "Clientas de años",
    quote:
      "Desde hace unos años nos atendemos en Maira. Un lugar cálido, con excelente atención de todo su personal, siempre buena onda y, sobre todo, excelente trabajo. ¡Muy recomendable!",
  },
  {
    id: "oreo",
    name: "Oreo González",
    service: "Corte",
    quote:
      "Una experiencia fantástica. Me hice un corte y salí encantada con el resultado. El ambiente es excelente, muy cómodo y acogedor. La atención es de primera: Maira es realmente una genia.",
  },
  {
    id: "elsa",
    name: "Elsa",
    service: "Atención personalizada",
    quote: "Muy buen trato y excelente profesional.",
  },
];

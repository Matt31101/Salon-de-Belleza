export interface ScheduleRow {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
}

export const SITE = {
  name: "Maira Estilista",
  subtitle: "Estética Integral Unisex",
  domain: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mairaestilista.com",
  neighborhood: "Buceo, Montevideo",
  address: "Andrés Aguiar 1722 bis, entre Ramón Anador y Pte. Oribe",
  city: "Buceo, Montevideo, Uruguay",
  phoneDisplay: "2487 3619",
  phoneHref: "tel:+59824873619",
  whatsappDisplay: "096 238 745",
  whatsappNumber: "59896238745",
  whatsappDefaultMessage: "Hola Maira, quiero agendar",
  whatsappHref:
    "https://wa.me/59896238745?text=Hola%20Maira%2C%20quiero%20agendar",
  email: "info@mairaestilista.com",
  emailHref: "mailto:info@mairaestilista.com",
  mapQuery:
    "Andrés Aguiar 1722 bis, Buceo, Montevideo, Uruguay",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Andres+Aguiar+1722+bis,+Montevideo,+Uruguay&output=embed",
  mapExternalUrl:
    "https://www.google.com/maps/search/?api=1&query=Andr%C3%A9s+Aguiar+1722+bis%2C+Buceo%2C+Montevideo",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? SITE.whatsappDefaultMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export const OPENING_HOURS: ScheduleRow[] = [
  { days: "Lunes", hours: "10:00 a 19:00" },
  { days: "Martes", hours: "15:00 a 19:00" },
  { days: "Miércoles a sábado", hours: "10:00 a 19:00" },
  { days: "Domingo", hours: "Cerrado", isClosed: true },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    handle: "@mairaestilista",
    href: "https://instagram.com/mairaestilista",
  },
  {
    name: "Facebook",
    handle: "PeluMairaEstilista",
    href: "https://facebook.com/PeluMairaEstilista",
  },
  {
    name: "TikTok",
    handle: "@mairaestilista_21",
    href: "https://tiktok.com/@mairaestilista_21",
  },
  {
    name: "YouTube",
    handle: "Maira Estilista",
    href: "https://youtube.com/channel/UCkBl7bi9nEP20WyfUZ49lfA",
  },
];

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/nuestros-servicios" },
  { label: "Precios", href: "/lista-de-precios" },
  { label: "Contacto", href: "/#contacto" },
] as const;

export const BOOKING_STEPS = [
  {
    step: "01",
    title: "Elegí servicio, día y hora",
    description:
      "Revisá las fechas disponibles en el calendario según nuestros horarios de atención en Buceo.",
  },
  {
    step: "02",
    title: "Confirmá tu turno por WhatsApp",
    description:
      "Al reservar se abre WhatsApp con tu día, hora y servicio ya escritos para que Maira te lo confirme.",
  },
  {
    step: "03",
    title: "Vení directo sin esperas",
    description:
      "Trabajamos con agenda previa para dedicarte el tiempo justo en Andrés Aguiar 1722 bis.",
  },
] as const;

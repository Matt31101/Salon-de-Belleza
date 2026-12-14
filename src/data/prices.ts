export interface PriceItem {
  id: string;
  category: string;
  name: string;
  price: number | null;
  priceLabel: string;
  note?: string;
}

export interface OfferItem {
  id: string;
  title: string;
  description: string;
  price: number;
  priceLabel: string;
  daysLabel: string;
}

export const MONDAY_TO_WEDNESDAY_OFFERS: OfferItem[] = [
  {
    id: "oferta-color-corte-brushing",
    title: "Color en raíces + corte + lavado y brushing",
    description: "Servicio completo de renovación en una sola visita.",
    price: 1920,
    priceLabel: "$1.920",
    daysLabel: "Lunes a miércoles",
  },
  {
    id: "oferta-color-brushing",
    title: "Color en raíces + lavado y brushing",
    description: "Retoque de raíz prolijo con lavado y peinado.",
    price: 1320,
    priceLabel: "$1.320",
    daysLabel: "Lunes a miércoles",
  },
  {
    id: "oferta-lavado-corte-brushing",
    title: "Lavado + corte y brushing",
    description: "Ideal para mantener la forma y el movimiento del corte.",
    price: 980,
    priceLabel: "$980",
    daysLabel: "Lunes a miércoles",
  },
];

export const PRICE_CATEGORIES = [
  "Todas",
  "Corte",
  "Podología",
  "Color en raíces",
  "Color y mechas",
  "Brushing",
  "Manicura",
  "Esmaltado semipermanente",
  "Depilación",
  "Capilares",
  "Corporales",
  "Faciales",
  "Cejas y pestañas",
  "Otros",
] as const;

export const PRICE_ITEMS: PriceItem[] = [
  // Corte
  { id: "corte-dama", category: "Corte", name: "Corte dama", price: 750, priceLabel: "$750" },
  { id: "corte-cerquillo", category: "Corte", name: "Corte de cerquillo", price: 250, priceLabel: "$250" },
  { id: "corte-hombre", category: "Corte", name: "Corte hombre", price: 390, priceLabel: "$390" },
  { id: "corte-hombre-barba", category: "Corte", name: "Corte hombre y barba", price: 550, priceLabel: "$550" },

  // Podología
  {
    id: "podologia-base",
    category: "Podología",
    name: "Podología",
    price: 810,
    priceLabel: "$810",
    note: "Profesional avalado por el M.S.P.",
  },
  {
    id: "podologia-manos",
    category: "Podología",
    name: "Podología y manos",
    price: 1050,
    priceLabel: "$1.050",
    note: "Lunes a jueves",
  },
  { id: "estetica-pie", category: "Podología", name: "Estética de pie", price: 550, priceLabel: "$550" },
  {
    id: "corte-una-esmalte",
    category: "Podología",
    name: "Corte de uña con esmalte",
    price: 530,
    priceLabel: "$530",
  },
  { id: "corte-una-pie", category: "Podología", name: "Corte de uña de pie", price: 440, priceLabel: "$440" },

  // Color en raíces
  { id: "raiz-1cm", category: "Color en raíces", name: "Color en raíces hasta 1 cm", price: 990, priceLabel: "$990" },
  { id: "raiz-2cm", category: "Color en raíces", name: "Color en raíces hasta 2 cm", price: 1090, priceLabel: "$1.090" },
  { id: "raiz-3cm", category: "Color en raíces", name: "Color en raíces hasta 3 cm", price: 1290, priceLabel: "$1.290" },
  { id: "raiz-4cm", category: "Color en raíces", name: "Color en raíces hasta 4 cm", price: 1390, priceLabel: "$1.390" },
  {
    id: "color-completo-consultar",
    category: "Color en raíces",
    name: "Color completo, cambios y correcciones",
    price: null,
    priceLabel: "A consultar",
  },

  // Color y mechas
  { id: "balayage", category: "Color y mechas", name: "Balayage", price: 2900, priceLabel: "Desde $2.900" },
  { id: "claritos", category: "Color y mechas", name: "Claritos", price: 2500, priceLabel: "Desde $2.500" },
  { id: "localizados", category: "Color y mechas", name: "Localizados", price: 380, priceLabel: "$380 c/u" },
  { id: "aplicacion-tinta", category: "Color y mechas", name: "Aplicación de tinta", price: 730, priceLabel: "$730" },
  {
    id: "mechas-papel",
    category: "Color y mechas",
    name: "Mechas por papel",
    price: null,
    priceLabel: "A consultar",
    note: "Incluye matiz",
  },

  // Brushing
  { id: "brushing-corto", category: "Brushing", name: "Brushing corto", price: 450, priceLabel: "$450" },
  { id: "brushing-melena", category: "Brushing", name: "Brushing melena", price: 480, priceLabel: "$480" },
  { id: "brushing-largo", category: "Brushing", name: "Brushing largo", price: 510, priceLabel: "$510" },
  { id: "brushing-extra-largo", category: "Brushing", name: "Brushing extra largo", price: 560, priceLabel: "$560" },

  // Manicura
  { id: "manicura-manos", category: "Manicura", name: "Manicura", price: 450, priceLabel: "$450" },
  { id: "manicura-cambio-esmalte", category: "Manicura", name: "Cambio de esmalte", price: 380, priceLabel: "$380" },
  { id: "manicura-semipermanente", category: "Manicura", name: "Semipermanente", price: 780, priceLabel: "$780" },
  {
    id: "manicura-manos-semi",
    category: "Manicura",
    name: "Manos con semipermanente",
    price: 1040,
    priceLabel: "$1.040",
  },

  // Esmaltado semipermanente
  {
    id: "semi-manos",
    category: "Esmaltado semipermanente",
    name: "Solo esmaltado semipermanente manos",
    price: 450,
    priceLabel: "$450",
  },
  { id: "semi-pies", category: "Esmaltado semipermanente", name: "Esmaltado semipermanente pies", price: 810, priceLabel: "$810" },
  { id: "semi-manos-pies", category: "Esmaltado semipermanente", name: "Esmaltado semipermanente manos y pies", price: 1250, priceLabel: "$1.250" },
  { id: "semi-podologia", category: "Esmaltado semipermanente", name: "Semipermanente con podología", price: 1300, priceLabel: "$1.300" },
  { id: "semi-manicura", category: "Esmaltado semipermanente", name: "Semipermanente con manicura", price: 1040, priceLabel: "$1.040" },

  // Depilación
  { id: "depi-cejas", category: "Depilación", name: "Cejas", price: 230, priceLabel: "$230" },
  { id: "depi-menton", category: "Depilación", name: "Mentón", price: 230, priceLabel: "$230" },
  { id: "depi-bozo", category: "Depilación", name: "Bozo", price: 230, priceLabel: "$230" },
  { id: "depi-axilas", category: "Depilación", name: "Axilas", price: 430, priceLabel: "$430" },
  { id: "depi-piernas", category: "Depilación", name: "Piernas", price: 590, priceLabel: "$590" },
  { id: "depi-media-pierna", category: "Depilación", name: "Media pierna", price: 480, priceLabel: "$480" },
  { id: "depi-entrepiernas", category: "Depilación", name: "Entrepiernas", price: 420, priceLabel: "$420" },
  { id: "depi-bikini", category: "Depilación", name: "Bikini", price: 520, priceLabel: "$520" },
  { id: "depi-tiro-cola", category: "Depilación", name: "Tiro de cola", price: 450, priceLabel: "$450" },
  { id: "depi-cavado", category: "Depilación", name: "Cavado", price: 490, priceLabel: "$490" },
  { id: "depi-cavado-profundo", category: "Depilación", name: "Cavado profundo", price: 650, priceLabel: "$650" },

  // Capilares
  { id: "cap-botox", category: "Capilares", name: "Botox capilar", price: 1300, priceLabel: "$1.300" },
  { id: "cap-progresivo", category: "Capilares", name: "Brushing progresivo", price: 1200, priceLabel: "Desde $1.200" },
  { id: "cap-hidrocauterizacion", category: "Capilares", name: "Hidrocauterización", price: 3050, priceLabel: "$3.050" },
  { id: "cap-ampollas-lino", category: "Capilares", name: "Ampollas de lino", price: 480, priceLabel: "$480" },
  { id: "cap-bano-argan", category: "Capilares", name: "Baño de crema de argán", price: 640, priceLabel: "$640" },
  { id: "cap-mascara-caviar", category: "Capilares", name: "Máscara de caviar", price: 800, priceLabel: "$800" },

  // Corporales
  {
    id: "corp-electrodos",
    category: "Corporales",
    name: "Electrodos",
    price: 580,
    priceLabel: "$580",
    note: "Pack 10 sesiones: $4.800",
  },
  {
    id: "corp-crioterapia",
    category: "Corporales",
    name: "Crioterapia",
    price: 480,
    priceLabel: "$480",
    note: "Pack 10 sesiones: $3.880",
  },
  {
    id: "corp-yesoterapia",
    category: "Corporales",
    name: "Yesoterapia",
    price: 720,
    priceLabel: "$720",
    note: "Pack 10 sesiones: $5.800",
  },
  {
    id: "corp-masaje-silla",
    category: "Corporales",
    name: "Masaje en silla",
    price: 630,
    priceLabel: "$630",
    note: "Sesión de 20 min",
  },

  // Faciales
  { id: "fac-limpieza-cutis", category: "Faciales", name: "Limpieza de cutis", price: 850, priceLabel: "$850" },
  {
    id: "fac-punta-diamante",
    category: "Faciales",
    name: "Limpieza profunda con punta de diamante",
    price: 1020,
    priceLabel: "$1.020",
    note: "Pack 3 sesiones: $2.750",
  },

  // Cejas y pestañas
  { id: "cp-ramilletes", category: "Cejas y pestañas", name: "Pestañas en ramilletes", price: 990, priceLabel: "$990" },
  { id: "cp-henna", category: "Cejas y pestañas", name: "Cejas en henna", price: 990, priceLabel: "$990" },
  { id: "cp-combo", category: "Cejas y pestañas", name: "Combo cejas en henna + pestañas", price: 1750, priceLabel: "$1.750" },

  // Otros
  { id: "otros-trenzas", category: "Otros", name: "Trenzas", price: 1200, priceLabel: "Desde $1.200" },
  { id: "otros-peinados", category: "Otros", name: "Peinados", price: 1200, priceLabel: "Desde $1.200" },
  { id: "otros-maquillaje", category: "Otros", name: "Maquillaje", price: 1200, priceLabel: "Desde $1.200" },
  { id: "otros-lavado-comun", category: "Otros", name: "Lavado común", price: 350, priceLabel: "$350" },
  { id: "otros-lavado-especial", category: "Otros", name: "Lavado especial", price: 400, priceLabel: "$400" },
];

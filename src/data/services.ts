export interface HomeServiceCard {
  id: string;
  index: string;
  title: string;
  summary: string;
  highlights: string[];
  startingPrice: string;
  photoLabel: string;
  imageSrc: string;
  imageAlt: string;
  categorySlug: string;
}

export interface ServiceDetailItem {
  id: string;
  name: string;
  category: string;
  description: string;
  badge?: string;
}

export const HOME_SERVICE_STACK: HomeServiceCard[] = [
  {
    id: "peluqueria-color",
    index: "01",
    title: "Peluquería y color",
    summary:
      "Cortes para dama, hombre y niños, coloración en raíces, balayage, claritos, mechas, brushing y peinados.",
    highlights: ["Corte dama $750 · hombre $390", "Color en raíces desde $990", "Balayage desde $2.900"],
    startingPrice: "Desde $250",
    photoLabel: "Peluquería, corte, brushing y color",
    imageSrc: "/images/service-peluqueria.jpg",
    imageAlt: "Estilista realizando brushing con cepillo y secador en cabello largo rubio",
    categorySlug: "peluqueria",
  },
  {
    id: "tratamientos-capilares",
    index: "02",
    title: "Tratamientos capilares",
    summary:
      "Recuperación, brillo y control del frizz con brushing progresivo, botox capilar, hidrocauterización, máscaras y ampollas.",
    highlights: ["Botox capilar $1.300", "Brushing progresivo desde $1.200", "Hidrocauterización $3.050"],
    startingPrice: "Desde $480",
    photoLabel: "Tratamientos capilares nutritivos",
    imageSrc: "/images/service-capilares.jpg",
    imageAlt: "Estilista peinando y tratando cabello lacio brillante en el salón",
    categorySlug: "capilares",
  },
  {
    id: "unas-podologia",
    index: "03",
    title: "Uñas y podología",
    summary:
      "Manicura tradicional, esmaltado semipermanente en manos y pies, estética de pie y podología con profesional avalado por el M.S.P.",
    highlights: ["Manicura $450 · semipermanente $780", "Podología (M.S.P.) $810", "Combo podología y manos lun–jue $1.050"],
    startingPrice: "Desde $380",
    photoLabel: "Manicura, semipermanente y podología",
    imageSrc: "/images/service-unas.jpg",
    imageAlt: "Detalle de manos con manicura prolija y esmaltado en tono natural",
    categorySlug: "unas-podologia",
  },
  {
    id: "cejas-pestanas",
    index: "04",
    title: "Cejas y pestañas",
    summary:
      "Diseño y definición de mirada con cejas en henna y pestañas en ramilletes, individuales o en combo.",
    highlights: ["Cejas en henna $990", "Pestañas en ramilletes $990", "Combo cejas y pestañas $1.750"],
    startingPrice: "Desde $990",
    photoLabel: "Diseño de cejas y pestañas",
    imageSrc: "/images/service-cejas.jpg",
    imageAlt: "Esteticista peinando y perfilando cejas con cepillo y pinza",
    categorySlug: "cejas-pestanas",
  },
  {
    id: "faciales-corporales",
    index: "05",
    title: "Faciales y corporales",
    summary:
      "Limpieza facial y profunda con punta de diamante, electrodos, crioterapia, yesoterapia y masaje en silla de 20 minutos.",
    highlights: ["Limpieza de cutis $850 · punta de diamante $1.020", "Electrodos, crioterapia y yesoterapia", "Masaje en silla (20 min) $630"],
    startingPrice: "Desde $480",
    photoLabel: "Cabina facial y tratamientos corporales",
    imageSrc: "/images/service-faciales.jpg",
    imageAlt: "Sesión de tratamiento corporal y masaje en cabina estética",
    categorySlug: "faciales-corporales",
  },
  {
    id: "depilacion",
    index: "06",
    title: "Depilación",
    summary:
      "Depilación descartable en zonas faciales y corporales con sistema español y roll-on, cuidando la piel en cada sesión.",
    highlights: ["Cejas, mentón o bozo $230", "Axilas $430 · media pierna $480 · piernas $590", "Bikini $520 · cavado $490 / profundo $650"],
    startingPrice: "Desde $230",
    photoLabel: "Depilación descartable",
    imageSrc: "/images/service-depilacion.jpg",
    imageAlt: "Depilación estética descartable en pierna sobre sillón claro",
    categorySlug: "depilacion",
  },
];

export const DETAILED_SERVICES: ServiceDetailItem[] = [
  {
    id: "corte",
    name: "Corte (dama, hombre y niños)",
    category: "Peluquería y color",
    description:
      "Cortes personalizados para dama, hombre, barba y niños, pensados según tu tipo de pelo, textura y caída natural para que sean fáciles de mantener todos los días.",
  },
  {
    id: "coloracion",
    name: "Coloración",
    category: "Peluquería y color",
    description:
      "Cobertura prolija de raíces por centímetro, aplicación de tinta y asesoramiento en color completo, cambios de tono y correcciones a medida en el salón.",
  },
  {
    id: "balayage-claritos-mechas",
    name: "Balayage, claritos y mechas",
    category: "Peluquería y color",
    description:
      "Iluminaciones suaves, balayage degradado, claritos y mechas localizadas para sumar luz y movimiento respetando la salud de la fibra capilar.",
  },
  {
    id: "peinados-maquillaje",
    name: "Peinados y maquillaje",
    category: "Peluquería y color",
    description:
      "Peinados, trenzas, brushing por largo y maquillaje social para eventos, fiestas o salidas, adaptados a tu estilo y duración deseada.",
  },
  {
    id: "brushing-progresivo",
    name: "Brushing progresivo",
    category: "Tratamientos capilares",
    description:
      "Alisado progresivo que reduce el volumen y controla el frizz, dejando el pelo más dócil, suave y fácil de peinar desde la primera aplicación.",
  },
  {
    id: "botox-hidrocauterizacion",
    name: "Botox capilar e hidrocauterización",
    category: "Tratamientos capilares",
    description:
      "Tratamientos intensivos para devolver elasticidad, sellar cutículas y recuperar cabellos sensibilizados por tintas, calor o sol.",
  },
  {
    id: "mascaras-ampollas",
    name: "Máscaras y ampollas",
    category: "Tratamientos capilares",
    description:
      "Nutrición puntual con ampollas de lino, baño de crema de argán y máscara de caviar para aportar hidratación profunda y brillo inmediato.",
  },
  {
    id: "manicura-semipermanente",
    name: "Manicura y esmaltado semipermanente",
    category: "Uñas y podología",
    description:
      "Cuidado completo de uñas y cutículas en manos y pies, cambio de esmalte clásico o esmaltado semipermanente de larga duración.",
  },
  {
    id: "podologia",
    name: "Podología",
    category: "Uñas y podología",
    badge: "Profesional avalado por el M.S.P.",
    description:
      "Atención podológica integral realizada por profesional avalado por el Ministerio de Salud Pública, además de estética de pie y corte de uñas.",
  },
  {
    id: "cejas-pestanas",
    name: "Cejas en henna y pestañas en ramilletes",
    category: "Cejas y pestañas",
    description:
      "Definición y sombreado natural de cejas con henna y colocación de pestañas en ramilletes para enmarcar la mirada, disponibles por separado o en combo.",
  },
  {
    id: "limpieza-facial",
    name: "Limpieza facial con punta de diamante",
    category: "Faciales y corporales",
    description:
      "Higiene facial clásica y limpieza profunda con microdermoabrasión con punta de diamante para renovar la textura de la piel y desobstruir poros.",
  },
  {
    id: "corporales",
    name: "Electrodos, crioterapia y yesoterapia",
    category: "Faciales y corporales",
    description:
      "Tratamientos corporales enfocados en tonificación y modelado, disponibles por sesión individual o en packs de 10 sesiones según tu objetivo.",
  },
  {
    id: "masaje-silla",
    name: "Masaje en silla (20 min)",
    category: "Faciales y corporales",
    description:
      "Sesión focalizada de 20 minutos para descargar tensiones en cuello, hombros y espalda alta en medio de tu jornada.",
  },
  {
    id: "depilacion-descartable",
    name: "Depilación descartable",
    category: "Depilación",
    description:
      "Depilación higiénica con material 100 % descartable mediante sistema español y roll-on, adaptada a zonas faciales, piernas y cavado.",
  },
];

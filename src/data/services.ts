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
      "Cortes para dama, hombre y niños, coloración en raíces, balayage, claritos, mechas, brushing, peinados, trenzas y maquillaje.",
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
      "Cortes personalizados para dama, hombre y niños, además de corte hombre con barba. Trabajamos según tu tipo de pelo, textura y caída natural para que el peinado sea fácil de mantener todos los días.",
  },
  {
    id: "corte-cerquillo",
    name: "Corte de cerquillo",
    category: "Peluquería y color",
    description:
      "Mantenimiento del flequillo o cerquillo para conservar la forma del corte entre visitas, con un acabado prolijo y adaptado a tu estilo.",
  },
  {
    id: "coloracion",
    name: "Coloración",
    category: "Peluquería y color",
    description:
      "Color en raíces según los centímetros de crecimiento, aplicación de tinta, color completo, cambios de tono y correcciones a medida. Incluye asesoramiento y matiz en los servicios de aclarado.",
  },
  {
    id: "balayage-claritos-mechas",
    name: "Balayage, claritos y mechas",
    category: "Peluquería y color",
    description:
      "Iluminaciones suaves, balayage degradado, claritos, mechas por papel y reflejos localizados para sumar luz y movimiento. Incluyen matiz para neutralizar tonos y sellar el reflejo final.",
  },
  {
    id: "peinados-trenzas",
    name: "Peinados y trenzas",
    category: "Peluquería y color",
    description:
      "Peinados recogidos, semirecogidos, ondas, rizos, alisados de larga duración, trenzas y brushing por largo para eventos, fiestas, novias o salidas.",
  },
  {
    id: "maquillaje",
    name: "Maquillaje social y de novia",
    category: "Peluquería y color",
    description:
      "Maquillaje natural para el día, glam para la noche o de alta definición para novias y quinceañeras, adaptado a tus rasgos, al evento y a la duración que necesites.",
  },
  {
    id: "eventos",
    name: "Combos para novias, madrinas y eventos",
    category: "Peluquería y color",
    description:
      "Coordinamos peinado, maquillaje, color, manos y pestañas para novias, madrinas, quinceañeras y egresadas, con una agenda pensada para que llegues tranquila y salgas impecable.",
  },
  {
    id: "brushing-progresivo",
    name: "Brushing progresivo",
    category: "Tratamientos capilares",
    description:
      "Alisado progresivo que reduce el volumen y controla el frizz, dejando el pelo más dócil, suave y fácil de peinar desde la primera aplicación.",
  },
  {
    id: "botox-capilar",
    name: "Botox capilar",
    category: "Tratamientos capilares",
    description:
      "Tratamiento intensivo con vitaminas, aminoácidos y proteínas para devolver elasticidad, brillo y suavidad a cabellos secos, dañados o con puntas abiertas.",
  },
  {
    id: "hidrocauterizacion",
    name: "Hidrocauterización",
    category: "Tratamientos capilares",
    description:
      "Rescate profundo para cabellos castigados por tintas, decoloración o calor. Sella la fibra, controla el frizz y devuelve disciplina, fuerza y brillo.",
  },
  {
    id: "tratamientos-expres",
    name: "Tratamientos exprés: ampollas, argán y caviar",
    category: "Tratamientos capilares",
    description:
      "Shots de nutrición para sumar a tu lavado o coloración: ampollas concentradas, baño de crema de argán o máscara de caviar para hidratación y brillo inmediato.",
  },
  {
    id: "manicura",
    name: "Manicura completa",
    category: "Uñas y podología",
    description:
      "Cuidado completo de uñas y cutículas, limado, hidratación y esmaltado común en manos. También disponible con esmaltado semipermanente de larga duración.",
  },
  {
    id: "esmaltado-semipermanente",
    name: "Esmaltado semipermanente",
    category: "Uñas y podología",
    description:
      "Color intenso y brillante en manos y pies con curado UV/LED, de 2 a 3 semanas de duración. Se puede combinar con manicura o con podología.",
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
    id: "cejas-henna",
    name: "Perfilado y diseño de cejas en henna",
    category: "Cejas y pestañas",
    description:
      "Diseño personalizado y sombreado con henna para rellenar, definir y enmarcar la mirada. El resultado dura hasta 2-3 semanas en la piel y hasta 6 semanas en el vello.",
  },
  {
    id: "pestanas-ramilletes",
    name: "Implante de pestañas en ramilletes",
    category: "Cejas y pestañas",
    description:
      "Aplicación de grupos de 4 o 5 extensiones a lo largo de la línea de las pestañas naturales para lograr una mirada densa y definida en menos tiempo.",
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

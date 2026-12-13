export interface GalleryCard {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export const GALLERY_CARDS: GalleryCard[] = [
  {
    id: "gal-salon",
    title: "El salón en Buceo",
    category: "Espacio",
    caption: "Ambiente cálido y atención personalizada en Andrés Aguiar 1722 bis.",
    imageSrc: "/images/gallery-salon.jpg",
    imageAlt: "Lavado capilar relajante en bacha del salón de belleza",
  },
  {
    id: "gal-color",
    title: "Corte, color y brillo",
    category: "Peluquería",
    caption: "Cortes precisos, tonos naturales y tratamientos para cuidar la fibra.",
    imageSrc: "/images/gallery-color.jpg",
    imageAlt: "Estilista realizando corte de precisión con tijera y peine",
  },
  {
    id: "gal-unas",
    title: "Manos, pies y podología",
    category: "Uñas",
    caption: "Manicura, semipermanente y podología con profesional avalado por el M.S.P.",
    imageSrc: "/images/gallery-unas.jpg",
    imageAlt: "Atención de podología y estética de pie con guantes e instrumental",
  },
  {
    id: "gal-mirada",
    title: "Cejas y pestañas",
    category: "Estética",
    caption: "Diseño de cejas en henna y colocación de pestañas en ramilletes.",
    imageSrc: "/images/gallery-mirada.jpg",
    imageAlt: "Colocación de pestañas en ramilletes con pinza de precisión",
  },
];

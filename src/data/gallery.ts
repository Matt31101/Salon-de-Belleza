export interface GalleryCard {
  id: string;
  title: string;
  category: string;
  caption: string;
  placeholderNote: string;
  imageSrc?: string;
}

export const GALLERY_CARDS: GalleryCard[] = [
  {
    id: "gal-salon",
    title: "El salón en Buceo",
    category: "Espacio",
    caption: "Ambiente cálido y atención personalizada en Andrés Aguiar 1722 bis.",
    placeholderNote: "Espacio reservado para foto real del frente o interior del salón",
  },
  {
    id: "gal-color",
    title: "Color, balayage y brillo",
    category: "Peluquería",
    caption: "Tonos naturales, iluminación suave y tratamientos para cuidar la fibra.",
    placeholderNote: "Espacio reservado para foto real de trabajo de color o balayage",
  },
  {
    id: "gal-unas",
    title: "Manos, pies y podología",
    category: "Uñas",
    caption: "Manicura, semipermanente y podología con profesional avalado por el M.S.P.",
    placeholderNote: "Espacio reservado para foto real de manicura o gabinete de podología",
  },
  {
    id: "gal-mirada",
    title: "Cejas, pestañas y faciales",
    category: "Estética",
    caption: "Diseño en henna, ramilletes y limpieza con punta de diamante.",
    placeholderNote: "Espacio reservado para foto real de cejas, pestañas o cabina facial",
  },
];

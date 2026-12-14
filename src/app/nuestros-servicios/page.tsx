import type { Metadata } from "next";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Nuestros servicios",
  description:
    "Conocé todos los servicios de Maira Estilista en Buceo, Montevideo: corte, coloración, balayage, botox capilar, peinados, maquillaje, manicura, podología avalada por M.S.P., cejas, pestañas, faciales, corporales y depilación.",
  alternates: {
    canonical: "/nuestros-servicios/",
  },
  openGraph: {
    title: `Nuestros servicios | ${SITE.name}`,
    description:
      "Peluquería, tratamientos capilares, uñas, podología (M.S.P.), cejas, pestañas, faciales, corporales y depilación en Buceo.",
    url: `${SITE.domain}/nuestros-servicios/`,
  },
};

export default function NuestrosServiciosPage() {
  return <ServicesCatalog />;
}

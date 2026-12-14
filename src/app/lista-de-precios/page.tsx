import type { Metadata } from "next";
import { PriceListExplorer } from "@/components/prices/PriceListExplorer";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Lista de precios",
  description:
    "Consultá todos los precios en pesos uruguayos de Maira Estilista en Buceo, Montevideo: corte, color en raíces, balayage, claritos, mechas, brushing, peinados, maquillaje, manicura, semipermanente, podología, depilación, tratamientos capilares, faciales y corporales.",
  alternates: {
    canonical: "/lista-de-precios/",
  },
  openGraph: {
    title: `Lista de precios | ${SITE.name}`,
    description:
      "Precios actualizados en pesos uruguayos y promociones de lunes a miércoles en Buceo, Montevideo.",
    url: `${SITE.domain}/lista-de-precios/`,
  },
};

export default function ListaDePreciosPage() {
  return <PriceListExplorer />;
}

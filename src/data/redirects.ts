export interface RedirectRule {
  from: string;
  to: string;
  status: 301;
  note: string;
}

/**
 * Redirecciones sugeridas para conservar el SEO de las URLs anteriores de mairaestilista.com
 */
export const LEGACY_REDIRECTS: RedirectRule[] = [
  { from: "/index.html", to: "/", status: 301, note: "Inicio anterior" },
  { from: "/servicios", to: "/nuestros-servicios/", status: 301, note: "Alias común de servicios" },
  { from: "/servicios.html", to: "/nuestros-servicios/", status: 301, note: "URL estática previa" },
  { from: "/nuestros-servicios.html", to: "/nuestros-servicios/", status: 301, note: "Extensión .html previa" },
  { from: "/precios", to: "/lista-de-precios/", status: 301, note: "Alias común de precios" },
  { from: "/precios.html", to: "/lista-de-precios/", status: 301, note: "URL estática previa" },
  { from: "/lista-de-precios.html", to: "/lista-de-precios/", status: 301, note: "Extensión .html previa" },
  { from: "/contacto", to: "/#contacto", status: 301, note: "Sección de contacto en Home" },
  { from: "/contacto.html", to: "/#contacto", status: 301, note: "URL estática previa" },
  { from: "/agenda", to: "/#agenda", status: 301, note: "Acceso directo al calendario de turnos" },
];

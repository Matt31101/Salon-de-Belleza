# Maira Estilista — Estética Integral Unisex

**Demo online:** [matt31101.github.io/Salon-de-Belleza](https://matt31101.github.io/Salon-de-Belleza/)

Sitio web de presentación para **Maira Estilista**, salón de estética integral unisex en Andrés Aguiar 1722 bis, Buceo, Montevideo.

Construido con **Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Lenis, GSAP y componentes de React Bits**.

## Experiencia

- **Inicio editorial** con anillo 3D de fotos (`SpinGallery`), fondo animado **Grainient** y marca al centro.
- Navegación fija tipo pill, barra de progreso de scroll y scroll suave con Lenis.
- **Servicios** en tarjetas apiladas y marquee con los tratamientos del salón.
- **Ofertas de lunes a miércoles** con tarjetas interactivas.
- **ScrollExpand** con una pausa visual del salón.
- **Galería** con paneles expandibles.
- **Opiniones reales** de clientas y valoración 4.9 en Google.
- **Gift cards**, combos para novias/madrinas/eventos y acceso directo a WhatsApp.
- **Agenda interactiva** con calendario, horarios y selección de servicio.
- **Preguntas frecuentes**, horarios, medios de pago, comodidades y mapa.
- Cursor personalizado de marca, animaciones con `prefers-reduced-motion` y diseño responsive mobile-first.

## Páginas

- `/` — Inicio completo con todas las secciones y la agenda (`#agenda`).
- `/nuestros-servicios/` — Detalle de servicios por categoría.
- `/lista-de-precios/` — Precios en pesos uruguayos con buscador, filtros y ofertas.

## Stack

- Next.js 16 con export estático (`output: "export"`).
- TypeScript y Tailwind CSS 4.
- Lenis para scroll suave y GSAP/ScrollTrigger para animaciones.
- Motion para microinteracciones.
- React Bits: BlurText, FadeContent, ScrollStack, ScrollReveal, ScrollVelocity, ScrollExpand, SpotlightCard, AccordionGallery, GlareHover, Magnet, Grainient.
- Sin base de datos ni backend propio.

## Desarrollo

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Preview de producción

```bash
npm run build
npm run preview
```

Abrir `http://localhost:4173`. Este comando sirve la carpeta estática `out/`.

## Calidad y verificación

```bash
npm run lint
npm run build
```

Resultado actual de Lighthouse en Inicio, Servicios y Precios:

- Accesibilidad: **100**
- Best practices: **100**
- SEO: **100**

Se verificaron navegación por anclas, agenda, enlaces de WhatsApp, mapa, menú móvil y layout responsive.

## Datos editables

- `src/data/site.ts` — contacto, WhatsApp, dirección, horarios, redes y enlaces.
- `src/data/services.ts` — tarjetas y detalle de servicios.
- `src/data/prices.ts` — precios, categorías y ofertas.
- `src/data/agenda.ts` — horarios por día, días bloqueados y turnos ocupados.
- `src/data/gallery.ts` — fotos y textos de la galería.
- `src/data/testimonials.ts` — opiniones y valoración de Google.
- `src/data/faq.ts` — preguntas frecuentes.

Las fotos están en `public/images/`.

## Agenda

La agenda funciona en el navegador: los turnos se guardan en `localStorage` y la confirmación final se envía por WhatsApp. No reserva plazas en un servidor. Para una versión con reservas reales habría que conectar una base de datos y autenticación.

## Publicación

El proyecto genera un sitio 100 % estático en `out/`.

```bash
npm run build        # dominio raíz (www.mairaestilista.com)
npm run build:pages  # GitHub Pages con basePath /Salon-de-Belleza
npm run deploy:pages # publica en la rama gh-pages
```

Más detalles y redirecciones SEO en [DEPLOY.md](./DEPLOY.md). Guía breve para mostrar el sitio en [PRESENTACION.md](./PRESENTACION.md).

## Créditos

- Componentes animados: [React Bits](https://reactbits.dev) de David Haz.
- Fotografías de apoyo en `public/images/` para la demo visual. Se recomienda reemplazarlas por fotos reales del salón antes de una publicación definitiva.

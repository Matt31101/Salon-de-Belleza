# Maira Estilista — Estética Integral Unisex

Sitio web estático en Next.js (App Router), TypeScript, Tailwind CSS, Lenis y React Bits para **Maira Estilista** (Andrés Aguiar 1722 bis, Buceo, Montevideo).

## Páginas incluidas
- `/` — Inicio con hero editorial, tarjetas apiladas de servicios, ofertas de lunes a miércoles, galería expandible, calendario interactivo de turnos (`#agenda`), horarios y mapa.
- `/nuestros-servicios/` — Detalle completo por categoría.
- `/lista-de-precios/` — Lista de precios en pesos uruguayos (`$`) con buscador y filtros por categoría.

## Dónde editar los datos
Todos los textos, precios, horarios y turnos están separados en `src/data/`:
- `src/data/site.ts` — contacto, WhatsApp, dirección, horarios y redes.
- `src/data/services.ts` — tarjetas de servicios y descripciones detalladas.
- `src/data/prices.ts` — precios en `$ UYU` y ofertas de lunes a miércoles.
- `src/data/agenda.ts` — horarios por día de la semana, días bloqueados y turnos pre-ocupados.
- `src/data/gallery.ts` — tarjetas de la galería (con marcadores visibles hasta sumar fotos reales en `public/images/`).

## Comandos
```bash
npm run dev          # desarrollo local
npm run lint         # validación ESLint
npm run build        # export estático en out/ para dominio raíz (www.mairaestilista.com)
npm run build:pages  # export estático con basePath /Salon-de-Belleza
npm run deploy:pages # publica en rama gh-pages de GitHub Pages
```

## Publicación en `www.mairaestilista.com`
Consultá [DEPLOY.md](./DEPLOY.md) para los pasos de publicación y las redirecciones `301` de las URLs anteriores.

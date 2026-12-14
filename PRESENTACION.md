# Presentación — Maira Estilista

**Demo online:** [matt31101.github.io/Salon-de-Belleza](https://matt31101.github.io/Salon-de-Belleza/)

## Preparar la demo

```bash
npm install
npm run build
npm run preview
```

Abrir [http://localhost:4173](http://localhost:4173).

Para desarrollo con recarga en vivo: `npm run dev` y abrir `http://localhost:3000`.

## Recorrido sugerido (3 minutos)

1. **Inicio**: anillo 3D de fotos, marca al centro, fondo Grainient y métricas del salón.
2. **Servicios**: tarjetas apiladas con precios de referencia y detalle por WhatsApp.
3. **Ofertas y marquee**: promociones de lunes a miércoles y servicios en movimiento.
4. **Galería**: expandir fotos y ver la experiencia del salón.
5. **Opiniones**: valoración 4.9 en Google y testimonios reales.
6. **Gift cards y eventos**: regalos, novias, madrinas y quinceañeras.
7. **Agenda**: elegir servicio, día y horario; confirmación por WhatsApp.
8. **Preguntas y ubicación**: pagos, comodidades, mapa y datos de contacto.

## Puntos para destacar

- Diseño a medida, sin plantilla: estética cálida, naranja terracota y verde petróleo.
- Experiencia mobile-first, navegación pill, scroll suave y microinteracciones.
- Anillo 3D con arrastre, inercia, scroll y pausa automática; fallback accesible a grilla.
- Cursor propio de la marca, adaptado a mouse, touch y `prefers-reduced-motion`.
- Contenido y precios centralizados en `src/data/`.
- Accesibilidad, SEO y best practices en **100** según Lighthouse.
- 100 % estático: rápido, económico de hostear y sin servidor propio.

## Qué es demo y qué es producción

- **Agenda**: los turnos se guardan en el navegador (`localStorage`) y se confirman por WhatsApp. No hay reserva en servidor.
- **Fotos**: son imágenes de apoyo de la demo; se recomienda reemplazarlas por fotos reales del salón antes de publicar.
- **Precios, servicios y horarios**: tomados de la información pública del salón; conviene que Maira los confirme antes de publicar.
- **Opiniones**: textos reales publicados por clientas en la web anterior del salón.
- **Google 4.9**: valoración pública declarada por el salón en sus redes.

## Checklist antes de enviar al dominio

- [ ] Confirmar precios y servicios vigentes.
- [ ] Confirmar horarios, feriados y duración de turnos.
- [ ] Revisar número de WhatsApp, teléfono, email y dirección.
- [ ] Definir si se reemplazan las fotos por imágenes reales.
- [ ] Probar la agenda en celular y escritorio.
- [ ] Ejecutar `npm run lint` y `npm run build`.
- [ ] Publicar según [DEPLOY.md](./DEPLOY.md) y enviar el sitemap a Google Search Console.

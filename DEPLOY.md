# Publicación en `www.mairaestilista.com` y redirecciones

Este proyecto genera un sitio **100 % estático** en la carpeta `out/` al ejecutar:

```bash
npm run build
```

## 1. Pasos para publicar en el dominio actual (`www.mairaestilista.com`)

### Opción A — Cloudflare Pages / Netlify / Vercel (recomendado por velocidad, SSL gratis y caché global)
1. Subí la carpeta `C:\Users\Usuario\Proyectos\maira-estilista` a un repositorio en GitHub.
2. Conectá el repositorio a **Cloudflare Pages** (o Vercel / Netlify):
   - **Build command:** `npm run build`
   - **Output directory:** `out`
3. Agregá el dominio personalizado `www.mairaestilista.com` (y `mairaestilista.com` redirigido a `www.mairaestilista.com`).
4. En el panel DNS de tu registrador de dominio (o Cloudflare DNS):
   - Apuntá `www` (`CNAME`) al destino que te indique el proveedor.
   - Verificá que quede activo el certificado SSL (`https://www.mairaestilista.com`).

### Opción B — Hosting tradicional (cPanel / Apache / FTP)
1. Ejecutá `npm run build` en tu máquina.
2. Hacé respaldo del sitio anterior en `public_html/`.
3. Subí todo el contenido de la carpeta `out/` a `public_html/`.
4. Creá o actualizá el archivo `.htaccess` en `public_html/` con las redirecciones 301 de abajo.

---

## 2. Redirecciones 301 para conservar el SEO de las URLs anteriores

El listado fuente también está guardado en `src/data/redirects.ts`.

### Si usás Cloudflare Pages o Netlify (`public/_redirects`)
```text
/index.html               /                     301
/servicios                /nuestros-servicios/  301
/servicios.html           /nuestros-servicios/  301
/nuestros-servicios.html  /nuestros-servicios/  301
/precios                  /lista-de-precios/    301
/precios.html             /lista-de-precios/    301
/lista-de-precios.html    /lista-de-precios/    301
/contacto                 /#contacto            301
/contacto.html            /#contacto            301
/agenda                   /#agenda              301
```

### Si usás Vercel (`vercel.json` en la raíz)
```json
{
  "redirects": [
    { "source": "/index.html", "destination": "/", "permanent": true },
    { "source": "/servicios", "destination": "/nuestros-servicios/", "permanent": true },
    { "source": "/servicios.html", "destination": "/nuestros-servicios/", "permanent": true },
    { "source": "/nuestros-servicios.html", "destination": "/nuestros-servicios/", "permanent": true },
    { "source": "/precios", "destination": "/lista-de-precios/", "permanent": true },
    { "source": "/precios.html", "destination": "/lista-de-precios/", "permanent": true },
    { "source": "/lista-de-precios.html", "destination": "/lista-de-precios/", "permanent": true },
    { "source": "/contacto", "destination": "/#contacto", "permanent": true },
    { "source": "/contacto.html", "destination": "/#contacto", "permanent": true },
    { "source": "/agenda", "destination": "/#agenda", "permanent": true }
  ]
}
```

### Si usás hosting Apache / cPanel (`.htaccess`)
```apache
RewriteEngine On

# Forzar HTTPS y www
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\.mairaestilista\.com$ [NC]
RewriteRule ^(.*)$ https://www.mairaestilista.com/$1 [L,R=301]

# Redirecciones de URLs viejas
Redirect 301 /servicios /nuestros-servicios/
Redirect 301 /servicios.html /nuestros-servicios/
Redirect 301 /nuestros-servicios.html /nuestros-servicios/
Redirect 301 /precios /lista-de-precios/
Redirect 301 /precios.html /lista-de-precios/
Redirect 301 /lista-de-precios.html /lista-de-precios/
Redirect 301 /contacto /#contacto
Redirect 301 /contacto.html /#contacto
Redirect 301 /agenda /#agenda
```

## 3. Verificación post-publicación
1. Abrir `https://www.mairaestilista.com/sitemap.xml` y `https://www.mairaestilista.com/robots.txt`.
2. Enviar `sitemap.xml` en Google Search Console.
3. Correr PageSpeed Insights / Lighthouse en móvil y confirmar puntaje `90+`.
4. Probar el flujo completo: WhatsApp, calendario de turnos, mapa, redes sociales y navegación mobile.
5. Confirmar antes de publicar:
   - precios y servicios vigentes en `src/data/prices.ts` y `src/data/services.ts`;
   - horarios y feriados en `src/data/agenda.ts`;
   - número de WhatsApp, teléfono y dirección en `src/data/site.ts`;
   - reemplazar las fotos de apoyo por fotos reales del salón si se desea;
   - que la agenda por `localStorage` sea suficiente o conectar un backend de reservas.

## 4. Preview de producción

```bash
npm run build
npm run preview
```

Abrir `http://localhost:4173`. El script sirve `out/` sin overlay de desarrollo, ideal para mostrar el sitio en una presentación.

Para GitHub Pages:

```bash
npm run build:pages
npm run preview
```

El preview responde también bajo `/Salon-de-Belleza/`.


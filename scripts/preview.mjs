/**
 * Preview local del export estático (`out/`).
 * Uso: npm run preview (luego abrir http://localhost:4173)
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";

const root = join(process.cwd(), "out");
const port = Number(process.env.PORT ?? 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === "/Salon-de-Belleza") pathname = "/Salon-de-Belleza/";
  if (pathname.startsWith("/Salon-de-Belleza/")) {
    pathname = pathname.slice("/Salon-de-Belleza".length);
  }

  const relative = normalize(pathname).replace(/^([/\\])+/, "");
  let file = join(root, relative);

  if (!file.startsWith(root + sep) && file !== root) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  try {
    const info = await stat(file);
    if (info.isDirectory()) file = join(file, "index.html");
  } catch {
    if (!extname(file)) file = join(file, "index.html");
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, {
      "content-type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
      "cache-control": "no-store",
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    response.end("<h1>404</h1><p>Ejecutá <code>npm run build</code> antes del preview.</p>");
  }
});

server.listen(port, () => {
  console.log(`Preview listo en http://localhost:${port}`);
});

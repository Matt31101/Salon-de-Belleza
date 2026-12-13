import Link from "next/link";
import { NAV_LINKS, OPENING_HOURS, SITE, SOCIAL_LINKS } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sand/50 pb-24 pt-14 text-ink sm:pb-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="font-display text-2xl font-medium tracking-tight">{SITE.name}</p>
          <p className="text-sm leading-relaxed text-muted">
            {SITE.subtitle}. {SITE.address}, {SITE.neighborhood}.
          </p>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
          >
            Agendar por WhatsApp
          </a>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-lg font-medium">Navegación</h2>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#agenda"
                className="inline-flex min-h-[36px] items-center text-muted transition-colors hover:text-ink"
              >
                Calendario de turnos
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-lg font-medium">Horarios</h2>
          <dl className="space-y-2 text-sm">
            {OPENING_HOURS.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 border-b border-line/70 pb-1.5">
                <dt className="text-muted">{row.days}</dt>
                <dd className={`tabular-nums font-medium ${row.isClosed ? "text-muted" : "text-ink"}`}>
                  {row.hours}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-lg font-medium">Contacto y redes</h2>
          <ul className="space-y-1.5 text-sm text-muted">
            <li>
              WhatsApp:{" "}
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-terracotta"
              >
                {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              Teléfono:{" "}
              <a
                href={SITE.phoneHref}
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-terracotta"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{" "}
              <a
                href={SITE.emailHref}
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-terracotta"
              >
                {SITE.email}
              </a>
            </li>
          </ul>

          <div className="flex flex-wrap gap-2 pt-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center rounded-full border border-line bg-cream px-3.5 text-xs font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-line px-5 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.name} — Buceo, Montevideo.</p>
        <p>Trabajamos con agenda previa · Estética Integral Unisex</p>
      </div>
    </footer>
  );
}

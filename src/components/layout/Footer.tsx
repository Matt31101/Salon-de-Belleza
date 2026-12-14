import Link from "next/link";
import { NAV_LINKS, OPENING_HOURS, SITE, SOCIAL_LINKS } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-pine pb-28 pt-16 text-cream sm:pb-24">
      <div
        aria-hidden="true"
        className="hero-glow -right-20 -top-24 h-72 w-72 bg-terracotta/20"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="font-display text-2xl font-medium tracking-tight text-cream">{SITE.name}</p>
          <p className="text-sm leading-relaxed text-cream/70">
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
          <h2 className="font-display text-lg font-medium text-cream">Navegación</h2>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link prefetch={false}
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-cream/70 transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link prefetch={false}
                href="/#agenda"
                className="inline-flex min-h-[36px] items-center text-cream/70 transition-colors hover:text-cream"
              >
                Calendario de turnos
              </Link>
            </li>
            <li>
              <Link prefetch={false}
                href="/#opiniones"
                className="inline-flex min-h-[36px] items-center text-cream/70 transition-colors hover:text-cream"
              >
                Opiniones
              </Link>
            </li>
            <li>
              <Link prefetch={false}
                href="/#gift-cards"
                className="inline-flex min-h-[36px] items-center text-cream/70 transition-colors hover:text-cream"
              >
                Gift cards
              </Link>
            </li>
            <li>
              <Link prefetch={false}
                href="/#preguntas"
                className="inline-flex min-h-[36px] items-center text-cream/70 transition-colors hover:text-cream"
              >
                Preguntas frecuentes
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-lg font-medium text-cream">Horarios</h2>
          <dl className="space-y-2 text-sm">
            {OPENING_HOURS.map((row) => (
              <div key={row.days} className="flex justify-between gap-4 border-b border-white/10 pb-1.5">
                <dt className="text-cream/70">{row.days}</dt>
                <dd
                  className={`tabular-nums font-medium ${
                    row.isClosed ? "text-cream/70" : "text-cream"
                  }`}
                >
                  {row.hours}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-lg font-medium text-cream">Contacto y redes</h2>
          <ul className="space-y-1.5 text-sm text-cream/70">
            <li>
              WhatsApp:{" "}
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-cream underline decoration-terracotta/70 underline-offset-4 hover:decoration-cream"
              >
                {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              Teléfono:{" "}
              <a
                href={SITE.phoneHref}
                className="font-medium text-cream underline decoration-white/25 underline-offset-4 hover:decoration-terracotta"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{" "}
              <a
                href={SITE.emailHref}
                className="font-medium text-cream underline decoration-white/25 underline-offset-4 hover:decoration-terracotta"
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
                className="inline-flex min-h-[40px] items-center rounded-full border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-cream/80 transition-colors hover:border-terracotta hover:text-cream"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {SITE.name} — Buceo, Montevideo.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p>Trabajamos con agenda previa · Estética Integral Unisex</p>
          <a
            href={SITE.mapExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-cream/80 transition-colors hover:text-cream"
          >
            <span aria-hidden="true" className="text-[#e9a887]">
              ★★★★★
            </span>
            4.9 en Google
          </a>
        </div>
      </div>
    </footer>
  );
}

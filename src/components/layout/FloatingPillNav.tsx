"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import GlareHover from "@/components/react-bits/GlareHover/GlareHover";
import Magnet from "@/components/react-bits/Magnet/Magnet";
import { NAV_LINKS, SITE } from "@/data/site";

export function FloatingPillNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center">
        <nav
          aria-label="Navegación principal"
          className="pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full border border-line bg-cream/92 px-3 py-2 shadow-sm backdrop-blur-md sm:px-4"
        >
          <Link prefetch={false}
            href="/"
            className="flex min-h-[44px] items-center gap-2 rounded-full px-2.5 text-ink transition-colors hover:text-terracotta"
          >
            <span className="font-display text-base font-medium tracking-tight sm:text-lg">
              {SITE.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link prefetch={false}
                    href={item.href}
                    className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-pine text-cream"
                        : "text-muted hover:bg-sand/60 hover:text-pine"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Magnet padding={45} magnetStrength={6} maxOffset={5}>
              <GlareHover
                borderRadius="9999px"
                glareColor="#ffe1c9"
                glareOpacity={0.45}
                glareSize={45}
                softness={0.7}
                rimGlint={false}
                className="p-0"
              >
                <Link prefetch={false}
                  href="/#agenda"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-terracotta px-4 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover sm:px-5"
                >
                  Agendar
                </Link>
              </GlareHover>
            </Magnet>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-pill-menu"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream text-ink transition-colors hover:bg-sand md:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div
            id="mobile-pill-menu"
            className="pointer-events-auto mt-2 w-full rounded-3xl border border-line bg-cream/96 p-3 shadow-sm backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link prefetch={false}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors ${
                        active ? "bg-pine text-cream" : "text-ink hover:bg-sand/60"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true" className="text-muted">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

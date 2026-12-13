import { SITE } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar por WhatsApp al 096 238 745"
      className="fixed bottom-4 right-4 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-terracotta px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-terracotta-hover sm:bottom-6 sm:right-6 sm:px-5"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
      >
        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.33a9.98 9.98 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.01C22.06 6.49 17.57 2 12.04 2Zm5.83 14.23c-.25.7-1.45 1.34-2 1.42-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.43Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}

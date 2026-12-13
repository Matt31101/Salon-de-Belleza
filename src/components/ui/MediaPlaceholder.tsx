interface MediaPlaceholderProps {
  label: string;
  hint?: string;
  className?: string;
}

export function MediaPlaceholder({
  label,
  hint = "Espacio reservado para foto real",
  className = "",
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-sand/65 p-6 text-center ${className}`}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream text-terracotta">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="h-5 w-5"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="10.5" r="1.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 16-5-5-4 4-2.5-2.5L3 18" />
        </svg>
      </span>
      <p className="mt-3 max-w-xs text-sm font-medium text-ink">{label}</p>
      <p className="mt-1 max-w-xs text-xs text-muted">{hint}</p>
    </div>
  );
}

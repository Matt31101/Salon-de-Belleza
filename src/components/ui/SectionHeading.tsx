import ScrollReveal from "@/components/react-bits/ScrollReveal/ScrollReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl space-y-3 ${className}`}>
      <p className="text-sm font-medium text-pine">{eyebrow}</p>
      <ScrollReveal
        splitBy="words"
        effect="rise"
        baseOpacity={1}
        enableBlur
        blurStrength={5}
        stagger={0.045}
        duration={0.85}
        smoothing={0.12}
        containerClassName="m-0"
        textClassName={`font-display text-[clamp(1.85rem,4vw,2.85rem)] font-normal leading-[1.08] tracking-tight text-ink ${titleClassName}`}
      >
        {title}
      </ScrollReveal>
      {description ? (
        <p className="text-pretty text-base leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}

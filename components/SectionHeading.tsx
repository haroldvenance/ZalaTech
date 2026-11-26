import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
  /** Affiche les petits traits décoratifs de chaque côté du titre. */
  lines?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  lines = false,
}: SectionHeadingProps) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}

      <h2
        className={`mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${
          lines ? "heading-lines flex items-center justify-center gap-4" : ""
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-7 text-muted-ink">{subtitle}</p>
      )}
    </div>
  );
}

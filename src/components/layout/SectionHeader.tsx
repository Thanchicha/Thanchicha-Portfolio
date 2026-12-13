import type { ReactNode } from "react";

interface SectionHeaderProps {
  /** "01"…"05". Omit on standalone pages — then no number and no outlined backdrop. */
  index?: string;
  label: string;
  /** Large display title. Rendered as h2 unless `as` is set. */
  title?: ReactNode;
  as?: "h1" | "h2";
  /** Right-aligned slot, e.g. a "View all" link. */
  aside?: ReactNode;
  /** Id for aria-labelledby on the parent section. */
  id?: string;
  /** "xl" = closing statement (Contact); "lg" for primary sections; "md" for quieter ones (Education). */
  size?: "xl" | "lg" | "md";
  /** Show the oversized outlined index behind the header (default true). */
  backdrop?: boolean;
  className?: string;
}

const titleSizes = {
  xl: "text-[clamp(4.25rem,16.5vw,15rem)] leading-[0.84]",
  lg: "text-[clamp(2.75rem,7vw,6rem)]",
  md: "text-[clamp(2.5rem,5vw,4.25rem)]",
};

/**
 * Editorial section header: mono index label + optional display title,
 * with an oversized outlined index number as a background layer.
 */
export function SectionHeader({
  index,
  label,
  title,
  as: Heading = "h2",
  aside,
  id,
  size = "lg",
  backdrop = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      {index && backdrop && (
        <span
          aria-hidden="true"
          className="display text-outline pointer-events-none absolute -top-[0.35em] -left-[0.04em] -z-10 select-none text-[clamp(7rem,18vw,15rem)]"
        >
          {index}
        </span>
      )}

      <div className="flex flex-col gap-4">
        <p className="label flex items-center gap-3">
          {index && <span className="text-lavender">{index}</span>}
          <span aria-hidden="true" className="h-px w-8 bg-fg/30" />
          <span>{label}</span>
        </p>
        {title ? (
          <Heading id={id} className={`display ${titleSizes[size]}`}>
            {title}
          </Heading>
        ) : (
          <Heading id={id} className="sr-only">
            {label}
          </Heading>
        )}
      </div>

      {aside && <div className="shrink-0">{aside}</div>}
    </header>
  );
}

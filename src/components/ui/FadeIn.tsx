import type { CSSProperties, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  /** Milliseconds before the animation starts. */
  delay?: number;
  className?: string;
}

/**
 * CSS-only entrance for above-the-fold content (page headers).
 * Unlike <Reveal>, it doesn't wait for JS hydration, so the largest
 * contentful paint isn't delayed. Reduced motion is handled in globals.css.
 */
export function FadeIn({ children, delay = 0, className = "" }: FadeInProps) {
  return (
    <div className={`anim-fade-up ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

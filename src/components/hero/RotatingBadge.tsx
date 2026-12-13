import { useId } from "react";

interface RotatingBadgeProps {
  text: string;
  center: string;
  className?: string;
}

const R = 64; // text circle radius in a 160×160 viewBox

/**
 * Circular text badge that slowly rotates (paused under reduced motion via global CSS).
 * Decorative: the same words appear elsewhere as real text.
 */
export function RotatingBadge({ text, center, className = "" }: RotatingBadgeProps) {
  // Unique per instance — the badge can appear more than once on a page.
  const pathId = `badge-circle-${useId().replace(/:/g, "")}`;
  return (
    // No position class here — the caller sets `absolute`/`relative` (both position the inner layers).
    <div aria-hidden="true" className={`aspect-square ${className}`}>
      <svg viewBox="0 0 160 160" className="anim-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path
            id={pathId}
            d={`M 80,80 m -${R},0 a ${R},${R} 0 1,1 ${R * 2},0 a ${R},${R} 0 1,1 -${R * 2},0`}
          />
        </defs>
        <text
          fill="currentColor"
          className="font-mono uppercase"
          style={{ fontSize: 12, letterSpacing: "0.21em" }}
        >
          {/* Font size + spacing are tuned so ~41 mono characters wrap the full circle
              (Chrome ignores textLength on textPath). */}
          <textPath href={`#${pathId}`}>
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[26%] flex items-center justify-center rounded-full border border-lavender/30 bg-bg/85">
        <span className="display text-[clamp(1.25rem,2vw,1.75rem)] leading-none text-lavender">{center}</span>
      </div>
    </div>
  );
}

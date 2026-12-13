/*
 * Hero decoration: orbit lines + sparkles. The background itself is the plain page colour
 * (owner request 2026-12-13: no purple haze / glow layers).
 */

/**
 * Orbit ellipses around the portrait, with sparkles on the main path.
 * Each instance needs its own gradient `id`: the desktop and phone orbits are both in the DOM, and a
 * gradient inside a display:none SVG cannot be used by the visible one.
 * `stroke` scales the line width (the phone orbit is drawn smaller, so it needs a thicker stroke).
 */
export function HeroOrbit({
  className = "",
  id = "hero-orbit",
  stroke = 1,
}: {
  className?: string;
  id?: string;
  stroke?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 800"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop
            offset="0"
            style={{ stopColor: "var(--lavender)" }}
            stopOpacity="0.15"
          />
          <stop
            offset="0.35"
            style={{ stopColor: "var(--lavender)" }}
            stopOpacity="0.7"
          />
          <stop
            offset="0.75"
            style={{ stopColor: "var(--lavender)" }}
            stopOpacity="0.9"
          />
          <stop
            offset="1"
            style={{ stopColor: "var(--lavender)" }}
            stopOpacity="0.5"
          />
        </linearGradient>
      </defs>
      <ellipse
        cx="400"
        cy="400"
        rx="380"
        ry="108"
        transform="rotate(-38 400 400)"
        stroke={`url(#${id})`}
        strokeWidth={1.4 * stroke}
      />
      <ellipse
        cx="470"
        cy="470"
        rx="400"
        ry="150"
        transform="rotate(-24 470 470)"
        style={{ stroke: "var(--lavender)" }}
        strokeOpacity="0.14"
        strokeWidth={stroke}
      />
      <Sparkle x={590} y={165} size={40} />
      <Sparkle x={232} y={620} size={30} />
    </svg>
  );
}

function Sparkle({ x, y, size }: { x: number; y: number; size: number }) {
  const s = size / 24;
  return (
    <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`}>
      <path
        d="M12 0C12.7 7.6 16.4 11.3 24 12C16.4 12.7 12.7 16.4 12 24C11.3 16.4 7.6 12.7 0 12C7.6 11.3 11.3 7.6 12 0Z"
        style={{ fill: "var(--fg)" }}
      />
    </g>
  );
}

/** Free-standing small sparkle (HTML positioned). */
export function SparkleDot({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M12 0C12.7 7.6 16.4 11.3 24 12C16.4 12.7 12.7 16.4 12 24C11.3 16.4 7.6 12.7 0 12C7.6 11.3 11.3 7.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

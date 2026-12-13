interface OutlineShapeProps {
  shape: "asterisk" | "cross" | "ring" | "orbit";
  className?: string;
  /** Stroke width in SVG units (viewBox is 100×100). */
  strokeWidth?: number;
}

/**
 * Thin outlined geometric motifs (from the visual references): asterisk, ×, ring, orbit.
 * Decorative only; color follows `currentColor`.
 */
export function OutlineShape({ shape, className = "", strokeWidth = 1 }: OutlineShapeProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {shape === "asterisk" && (
        <path d="M44 6h12v30l26-15 6 10-26 15 26 15-6 10-26-15v30H44V64L18 79l-6-10 26-15-26-15 6-10 26 15z" />
      )}
      {shape === "cross" && (
        <path d="M20 8l30 30 30-30 12 12-30 30 30 30-12 12-30-30-30 30L8 80l30-30L8 20z" />
      )}
      {shape === "ring" && <circle cx="50" cy="50" r="46" />}
      {shape === "orbit" && (
        <>
          <ellipse cx="50" cy="50" rx="48" ry="18" transform="rotate(-18 50 50)" />
          <ellipse cx="50" cy="50" rx="48" ry="30" transform="rotate(24 50 50)" opacity="0.6" />
          <circle cx="94" cy="38" r="1.6" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

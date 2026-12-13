interface GlowOrbProps {
  className?: string;
  /** Diameter in px. */
  size?: number;
  color?: "purple" | "violet" | "lavender";
  /** 0–1 */
  intensity?: number;
}

const colors = {
  purple: "117, 68, 216",
  violet: "155, 109, 255",
  lavender: "200, 181, 255",
};

/** Soft blurred light source. Decorative only. Position it with className (absolute …). */
export function GlowOrb({ className = "", size = 520, color = "purple", intensity = 0.45 }: GlowOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at center, rgba(${colors[color]}, ${intensity}) 0%, rgba(${colors[color]}, 0) 70%)`,
        filter: "blur(40px)",
      }}
    />
  );
}

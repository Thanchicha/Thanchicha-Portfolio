// Page-wide decorative layers: film grain + editorial column guides.
// Both are fixed, aria-hidden and ignore pointer events.

const NOISE_SVG = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`,
);

export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.035]"
      style={{ backgroundImage: `url("data:image/svg+xml,${NOISE_SVG}")` }}
    />
  );
}

/** Thin vertical guides aligned to the content container (desktop only). */
export function ColumnGuides() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden lg:block">
      <div className="container-x relative h-full">
        <div className="absolute inset-y-0 left-[var(--gutter)] right-[var(--gutter)] grid grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="border-l border-line last:border-r" />
          ))}
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import { OutlineShape } from "@/components/ui/OutlineShape";

interface PortraitProps {
  /** Real photo. Undefined → designed placeholder (never a generated face). */
  image?: { src: string; alt: string };
  /** "arch" = rounded top (hero). "circle" = round crop (contact). */
  shape?: "arch" | "circle" | "frame";
  /** Passed to next/image `sizes`. */
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Editorial portrait frame. The real photo is shown with its original colours
 * (no tint or filter) — owner request.
 */
export function Portrait({
  image,
  shape = "arch",
  sizes = "100vw",
  priority = false,
  className = "",
}: PortraitProps) {
  const radius = shape === "arch" ? "rounded-t-[999px]" : shape === "frame" ? "rounded-md" : "rounded-full";

  return (
    <div className={`relative ${className}`}>
      <div className={`relative h-full w-full overflow-hidden ${radius} bg-surface`}>
        {image ? (
          <>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover object-top"
            />
          </>
        ) : (
          <PortraitPlaceholder radius={radius} />
        )}
      </div>
    </div>
  );
}

function PortraitPlaceholder({ radius }: { radius: string }) {
  return (
    <div
      role="img"
      aria-label="Portrait coming soon"
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(120% 70% at 50% 100%, rgba(117,68,216,0.55) 0%, rgba(117,68,216,0.12) 45%, transparent 75%), var(--surface)",
      }}
    >
      {/* Inner hairline frame following the outer shape */}
      <div aria-hidden="true" className={`absolute inset-3 border border-lavender/15 ${radius}`} />
      {/* Fine digital grid, faded toward the top */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--lavender) 8%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--lavender) 8%, transparent) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to top, black 10%, transparent 80%)",
        }}
      />
      <OutlineShape
        shape="orbit"
        className="absolute top-1/2 left-1/2 w-[140%] -translate-x-1/2 -translate-y-1/2 text-lavender/25"
      />
      {/* Ring + label sit in the upper part so overlapping headline type never covers them */}
      <div aria-hidden="true" className="absolute inset-x-0 top-[14%] flex flex-col items-center gap-4 xl:gap-6">
        <OutlineShape shape="ring" className="w-[min(34%,8.5rem)] text-lavender/25" />
        <p className="label flex items-center gap-2 text-lavender/70">
          <span className="size-1.5 rounded-full bg-violet" />
          Portrait — coming soon
        </p>
      </div>
    </div>
  );
}

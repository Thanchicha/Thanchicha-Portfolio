import type React from "react";
import Image from "next/image";
import { OutlineShape } from "@/components/ui/OutlineShape";
import type { Project } from "@/lib/types";

interface ProjectVisualProps {
  project: Project;
  /** Position in the list — varies the abstract composition so cards don't repeat. */
  index: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Inline style for the frame, e.g. an aspect ratio taken from the image. */
  style?: React.CSSProperties;
}

const compositions = [
  { glow: "75% 20%", shape: "orbit", shapeCls: "right-[-18%] top-[-10%] w-[85%]" },
  { glow: "20% 80%", shape: "asterisk", shapeCls: "right-[10%] top-[14%] w-[22%]" },
  { glow: "85% 85%", shape: "ring", shapeCls: "left-[8%] top-[10%] w-[38%]" },
  { glow: "50% 0%", shape: "cross", shapeCls: "right-[12%] bottom-[30%] w-[18%]" },
] as const;

/**
 * Project thumbnail. Uses the real image when provided; otherwise an abstract,
 * clearly non-screenshot composition (glow + outlined title + motif) so nothing
 * pretends to be a real product screen.
 */
export function ProjectVisual({ project, index, className = "", sizes = "50vw", priority, style }: ProjectVisualProps) {
  if (project.thumbnail) {
    return (
      <div className={`relative overflow-hidden bg-surface ${className}`} style={style}>
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={project.thumbnail.position ? { objectPosition: project.thumbnail.position } : undefined}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  const c = compositions[index % compositions.length];

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-surface ${className}`}
      style={{
        background: `radial-gradient(90% 90% at ${c.glow}, rgba(117,68,216,0.45) 0%, rgba(117,68,216,0.08) 45%, transparent 70%), var(--surface)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--lavender) 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--lavender) 7%, transparent) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(circle at 50% 50%, black 20%, transparent 75%)",
        }}
      />
      <OutlineShape
        shape={c.shape}
        className={`absolute text-lavender/30 transition-transform duration-700 ease-out group-hover:rotate-12 ${c.shapeCls}`}
      />
      {/* Experimental crop: oversized outlined title bleeding off the frame */}
      <span className="display text-outline absolute -bottom-[0.18em] -left-[0.04em] text-[clamp(5rem,11vw,10rem)] leading-none whitespace-nowrap transition-transform duration-700 ease-out group-hover:translate-x-3">
        {project.title}
      </span>
    </div>
  );
}

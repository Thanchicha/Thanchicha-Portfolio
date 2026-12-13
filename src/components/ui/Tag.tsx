import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  tone?: "default" | "accent";
  className?: string;
}

/** Small non-interactive label chip. */
export function Tag({ children, tone = "default", className = "" }: TagProps) {
  const tones = {
    default: "border-fg/15 text-muted",
    accent: "border-violet/40 text-lavender bg-purple/10",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

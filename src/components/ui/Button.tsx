import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "glow" | "ghost" | "text";

interface ButtonLinkProps extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  href: string;
  variant?: Variant;
  /** "right" for in-page/forward, "external" for new tab / mailto. */
  icon?: "right" | "external" | "plus" | "none";
  /** "compact" = small on phones, regular from `sm` up. */
  size?: "md" | "compact";
  children: ReactNode;
}

const base = "group inline-flex items-center font-mono uppercase transition-colors duration-300";

const sizes = {
  md: "gap-3 text-xs tracking-[0.16em]",
  compact: "gap-2 text-[0.62rem] tracking-[0.1em] sm:gap-3 sm:text-xs sm:tracking-[0.16em]",
};

const pads = {
  md: "px-6 py-3.5",
  compact: "px-3 py-3 sm:px-6 sm:py-3.5",
};

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-fg text-bg hover:bg-lavender",
  glow: "rounded-full bg-lavender text-bg shadow-[0_0_32px_rgba(155,109,255,0.55)] hover:bg-fg",
  ghost: "rounded-full border border-fg/20 text-fg hover:border-violet hover:text-lavender",
  text: "py-1 text-fg hover:text-lavender",
};

/**
 * Link styled as a button. Internal paths use next/link; hashes, mailto and
 * external URLs use a plain <a> so native smooth scrolling still works.
 */
export function ButtonLink({
  href,
  variant = "primary",
  icon = "right",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  const pad = variant === "text" ? "" : pads[size];
  const cls = `${base} ${sizes[size]} ${pad} ${variants[variant]} ${className}`;
  const Icon = icon === "external" ? ArrowUpRight : icon === "right" ? ArrowRight : icon === "plus" ? Plus : null;
  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </>
  );

  const isPlainAnchor = href.startsWith("#") || href.startsWith("mailto:") || /^https?:/.test(href);
  if (isPlainAnchor) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

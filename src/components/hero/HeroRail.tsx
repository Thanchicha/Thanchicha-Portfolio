import { Mail } from "lucide-react";
import { sectionIds } from "@/content/navigation";
import { profile } from "@/content/profile";

/**
 * Thin vertical rail on the left edge of the hero (desktop only):
 * email + any provided social profiles at the top, a scroll cue at the bottom.
 * Socials without a real URL are not rendered.
 */
export function HeroRail() {
  const socials = Object.values(profile.socials).filter(
    (s): s is { label: string; href: string } => Boolean(s.href),
  );

  return (
    <div className="absolute inset-y-0 left-0 z-30 hidden w-[6vw] flex-col items-center justify-between border-r border-fg/10 pt-[calc(var(--nav-height)+2rem)] pb-[6vh] xl:flex">
      <ul className="flex flex-col items-center gap-5">
        <li>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.firstName}`}
            className="-m-2 flex size-8 items-center justify-center text-muted transition-colors hover:text-lavender"
          >
            <Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </a>
        </li>
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="label block px-2 py-1 text-muted transition-colors hover:text-lavender [writing-mode:vertical-rl]"
            >
              {s.label}
            </a>
          </li>
        ))}
        <li aria-hidden="true" className="mt-2 h-16 w-px bg-fg/15" />
      </ul>

      <a
        href={`#${sectionIds.education}`}
        aria-label="Scroll to Education"
        className="group flex flex-col items-center gap-4 px-2 py-1 text-muted transition-colors hover:text-fg"
      >
        <span className="label rotate-180 [writing-mode:vertical-rl] group-hover:text-fg">Scroll down</span>
        <span aria-hidden="true" className="relative flex h-9 w-6 justify-center rounded-full border border-fg/40 pt-1.5">
          <span className="anim-scroll-cue h-2 w-0.5 rounded-full bg-lavender" />
        </span>
      </a>
    </div>
  );
}

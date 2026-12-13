import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { OutlineShape } from "@/components/ui/OutlineShape";
import { notFoundPage as copy } from "@/content/pages";

export const metadata: Metadata = {
  title: copy.title,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="nf-title"
      className="relative isolate flex min-h-dvh items-center overflow-clip pt-[var(--nav-height)] pb-16"
    >
      <GlowOrb className="top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2" size={640} intensity={0.35} />
      <span
        aria-hidden="true"
        className="display text-outline pointer-events-none [-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--lavender)_30%,transparent)] absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[clamp(10rem,42vw,34rem)] leading-none select-none"
      >
        404
      </span>
      <OutlineShape shape="cross" className="anim-spin-slow absolute top-[22%] right-[12%] -z-10 w-14 text-lavender/30 md:w-20" />

      <div className="container-x flex flex-col items-center gap-6 text-center">
        <p className="label text-lavender">{copy.label}</p>
        <h1 id="nf-title" className="display text-[clamp(3rem,9vw,7rem)]">
          {copy.title}
        </h1>
        <p className="max-w-md text-lg text-muted">{copy.text}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">{copy.home}</ButtonLink>
          <ButtonLink href="/work" variant="ghost">
            {copy.work}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

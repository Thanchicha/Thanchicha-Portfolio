import type { CSSProperties } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { sectionIds } from "@/content/navigation";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { HeroOrbit, SparkleDot } from "./HeroBackdrop";
import { HeroRail } from "./HeroRail";
import { Portrait } from "./Portrait";

/** Animation delay helper for the CSS load animations (see globals.css). */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * 01 — Hero, matched to the owner's reference mock (2026-12-13).
 * lg+ is laid out in viewport units (measured from the 1717×916 reference) so the
 * composition holds its proportions at every desktop size:
 *   text column from 9vw · didone statement · intro · roles row · CTAs · giant italic name at the bottom,
 *   cut-out portrait centred at 68vw, lavender light disc + beams, orbit with sparkles,
 *   tagline at 86vw, contact icons bottom-right.
 * Below lg: location → name → portrait → statement → intro → roles → CTAs → tagline (flex `order-*`).
 */
export function Hero({ locale = "en" }: { locale?: Locale }) {
  const { profile } = getContent(locale);
  const cutout = profile.portraitCutout;
  const photo = cutout ?? profile.portrait;

  return (
    <section id={sectionIds.home} aria-labelledby="hero-title" className="relative isolate overflow-clip">
      <HeroRail />

      {/* Desktop portrait (lg+) — sized from the viewport, bleeds to the bottom */}
      <div
        className="anim-reveal-up absolute bottom-0 left-[74vw] z-10 hidden aspect-[1122/1402] w-[min(72vh,40.5vw)] -translate-x-1/2 lg:block"
        style={d(150)}
      >
        {photo ? <HeroPhoto image={photo} cutout={Boolean(cutout)} /> : <Portrait className="h-full w-full" />}
      </div>
      <HeroOrbit className="absolute top-[52vh] left-[74vw] z-[5] hidden w-[64vw] -translate-x-1/2 -translate-y-1/2 lg:block" />
      <SparkleDot className="absolute top-[45vh] left-[49vw] z-20 hidden size-5 text-fg/90 lg:block" />

      <div className="relative flex min-h-svh flex-col px-[var(--gutter)] pt-[calc(var(--nav-height)+0.75rem)] pb-8 lg:h-dvh lg:min-h-0 lg:pt-[15vh] lg:pr-[5vw] lg:pb-[3vh] lg:pl-[9vw]">
        {/* Location (lg+ only — phone hero is photo + name + roles + CTAs) */}
        <div className="anim-fade-up order-0 flex items-center gap-5" style={d(100)}>
          <p className="shrink-0 font-mono text-[0.72rem] tracking-[0.28em] text-fg/85 uppercase">{profile.location}</p>
          <span aria-hidden="true" className="h-px w-full max-w-[30vw] bg-gradient-to-r from-fg/25 to-transparent" />
        </div>

        {/*
          Photo stage. Below lg: the photo fills the first screen and the name sits over its
          bottom-right corner. On lg+ the stage is `display: contents`, so the h1 joins the text
          column (order-5, bottom) and the desktop portrait above takes over.
        */}
        <div className="relative order-1 flex min-h-[50svh] flex-1 flex-col justify-end lg:contents">
          <div className="anim-reveal-up absolute inset-x-0 top-0 bottom-[calc(clamp(3rem,17vw,7rem)*0.96)] -translate-x-[12%] md:bottom-[calc(13vw*0.96)] md:-translate-x-[10%] lg:hidden" style={d(150)}>
            <HeroOrbit id="hero-orbit-mobile" stroke={2} className="absolute top-1/2 left-1/2 -z-10 w-[150%] -translate-x-1/2 -translate-y-1/2" />
            {photo ? <HeroPhoto image={photo} cutout={Boolean(cutout)} mobile /> : <Portrait className="h-full w-full" />}
          </div>

          {/* Tagline beside the photo (phones/tablets; lg+ has its own at 90.5vw) */}
          <div className="anim-fade-up absolute top-[34%] right-0 z-20 flex w-[27%] flex-col items-end gap-3 text-right md:top-[40%] md:w-[24%] lg:hidden" style={d(650)}>
            <p lang="en" className="font-serif text-[clamp(1rem,4.6vw,1.9rem)] leading-[1.1] text-fg italic">{profile.supporting}</p>
            <span aria-hidden="true" className="h-px w-10 bg-fg/70" />
          </div>

        {/* lg+: this box takes all height left under the CTAs (size container), and the name scales to fill it (cqh) without reaching the photo (vw bound). */}
        <div className="contents lg:order-5 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:[container-type:size]">
        <h1
          id="hero-title"
          className="display relative z-20 self-end text-right text-[clamp(3rem,17vw,7rem)] leading-[0.86] md:text-[13vw] lg:self-auto lg:text-left lg:text-[max(3.5rem,min(calc((65vw-min(26.42vh,14.86vw)-2.5rem)/4.586),calc(100cqh/1.9)))]"
        >
          <span className="block overflow-hidden pt-[0.08em] pr-[0.1em]">
            <span
              className="anim-rise block bg-gradient-to-r from-lavender via-violet to-lavender bg-clip-text text-transparent"
              style={d(200)}
            >
              {profile.firstName}
            </span>
          </span>
          <span className="block overflow-hidden pt-[0.04em] pr-[0.1em] pb-[0.06em]">
            <span
              className="anim-rise block bg-gradient-to-b from-fg to-lavender bg-clip-text text-transparent"
              style={d(320)}
            >
              {profile.lastName}
            </span>
          </span>
        </h1>
        </div>
        </div>

        {/* Statement (lg+ only) */}
        <p
          className="display anim-fade-up relative z-20 order-3 mt-10 hidden text-[clamp(2rem,8.5vw,3.25rem)] leading-[0.95] lg:order-1 lg:mt-[3vh] lg:block lg:text-[min(3.4vw,6.3vh)]"
          style={d(300)}
        >
          {profile.headline[0]}
          <br />
          <span className="text-lavender">{profile.headline[1]}</span>
        </p>

        {/* Intro (lg+ only) */}
        <p
          className="anim-fade-up order-4 mt-6 hidden max-w-[34rem] lg:block leading-[1.45] text-fg/85 lg:order-2 lg:mt-[3vh] lg:w-[clamp(22rem,32vw,34rem)] lg:text-[clamp(0.95rem,1vw,1.15rem)]"
          style={d(400)}
        >
          {profile.intro}
        </p>

        {/* Roles */}
        <div className="anim-fade-up order-5 mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 lg:order-3 lg:mt-[3vh] lg:max-w-[calc(74vw-min(26.4vh,14.86vw)-9vw-1.5rem)]" style={d(480)}>
          <p className="text-[0.72rem] tracking-[0.06em] text-fg/75 uppercase">Interested in</p>
          <span aria-hidden="true" className="hidden h-8 w-px bg-fg/35 sm:block" />
          <ul className="flex flex-wrap gap-2.5">
            {profile.heroRoles.map((role) => (
              <li key={role} className="rounded-full border border-fg/30 px-3 py-1.5 text-[0.68rem] tracking-[0.02em] text-fg uppercase sm:px-4 sm:py-2 sm:text-[0.75rem]">
                {role}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="anim-fade-up order-6 mt-5 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:gap-6 lg:order-4 lg:mt-[1.8vh] lg:mb-[3vh]" style={d(560)}>
          <ButtonLink href={`#${sectionIds.projects}`} variant="glow" className="justify-center">
            Explore my work
          </ButtonLink>
          <ButtonLink href={`#${sectionIds.contact}`} variant="ghost" icon="plus" className="justify-center">
            Get in touch
          </ButtonLink>
        </div>

        {/* Tagline — 86vw on lg+, end of flow below */}
        <div
          className="anim-fade-up relative z-20 order-7 mt-12 hidden flex-col gap-5 lg:absolute lg:flex lg:top-[46vh] lg:left-[90.5vw] lg:mt-0 lg:w-[8vw]"
          style={d(650)}
        >
          <p lang="en" className="font-serif text-[1.75rem] leading-[1.08] text-fg italic lg:text-[min(1.45vw,2.8vh)]">{profile.supporting}</p>
          <span aria-hidden="true" className="h-px w-14 bg-fg/70" />
        </div>
      </div>

      {/* Contact icons bottom-right: email + socials that have a real URL */}
      <ul className="absolute right-[4vw] bottom-[6vh] z-30 hidden gap-3 lg:flex">
        <li>
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.firstName}`}
            className="flex size-9 items-center justify-center rounded-full border border-fg/35 text-fg transition-colors hover:border-lavender hover:text-lavender"
          >
            <Mail aria-hidden="true" className="size-4" strokeWidth={1.6} />
          </a>
        </li>
        {[
          { s: profile.socials.linkedin, Icon: LinkedInIcon },
          { s: profile.socials.github, Icon: GitHubIcon },
        ].map(({ s, Icon }) =>
          s.href ? (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
                className="flex size-9 items-center justify-center rounded-full border border-fg/35 text-fg transition-colors hover:border-lavender hover:text-lavender"
              >
                <Icon aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          ) : null,
        )}
      </ul>
    </section>
  );
}

function HeroPhoto({
  image,
  cutout,
  mobile = false,
}: {
  image: { src: string; alt: string };
  cutout: boolean;
  mobile?: boolean;
}) {
  // A cut-out photo is shown as-is, its bottom edge flush with the screen; a regular photo gets soft masked edges.
  // A cut-out photo is shown as-is (no fade); a regular photo gets soft masked edges.
  const mask = !cutout
    ? "radial-gradient(ellipse 62% 70% at 50% 42%, black 58%, transparent 100%)"
    : undefined;
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      priority
      sizes={mobile ? "(min-width: 448px) 448px, 100vw" : "40vw"}
      className={cutout ? "object-contain object-bottom" : "object-cover object-[50%_20%]"}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    />
  );
}

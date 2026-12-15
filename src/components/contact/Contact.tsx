import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { OutlineShape } from "@/components/ui/OutlineShape";
import { Reveal } from "@/components/ui/Reveal";
import { sectionIds } from "@/content/navigation";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { CopyEmailButton } from "./CopyEmailButton";

/** "Let's connect." → outlined first word, gradient rest. */
function Headline({ text }: { text: string }) {
  const [first, ...rest] = text.split(" ");
  return (
    <>
      <span className="block text-transparent [-webkit-text-stroke:1.5px_color-mix(in_srgb,var(--lavender)_75%,transparent)]">{first}</span>
      <span className="block bg-gradient-to-r from-lavender via-violet to-purple bg-clip-text pb-[0.04em] text-transparent">
        {rest.join(" ")}
      </span>
    </>
  );
}

const rowLabel = "label shrink-0 sm:w-28 sm:pt-1.5";
const row = "flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4";

/** 05 — Contact: closing statement, email (link + copy), socials when real, location. */
export function Contact({ locale = "en" }: { locale?: Locale }) {
  const { profile, opensInNewTab } = getContent(locale);
  const { email, location, contact, socials } = profile;
  // Only socials with a real URL are shown (CLAUDE.md §1 — never invent links).
  const liveSocials = Object.values(socials).filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <section id={sectionIds.contact} aria-labelledby="contact-title" className="relative overflow-clip pt-24 pb-20 md:pt-32 md:pb-28">
      <GlowOrb className="-bottom-60 left-1/2 -z-10 -translate-x-1/2" size={720} intensity={0.35} />

      <div className="container-x relative">
        <OutlineShape
          shape="asterisk"
          className="anim-spin-slow absolute top-6 right-[var(--gutter)] w-16 text-lavender/30 sm:w-24 lg:top-24 lg:w-32"
        />

        <Reveal>
          <SectionHeader index="05" label="Contact" id="contact-title" size="xl" backdrop={false} title={<Headline text={contact.headline} />} />
        </Reveal>

        <div className="mt-14 grid gap-12 border-t border-line pt-10 md:mt-20 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0.05} className="flex flex-col gap-8 lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-fg/90 md:text-xl">{contact.text}</p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7 lg:col-start-6">
            <ul className="flex flex-col">
              {/* Email: font follows the row width (container query) so the address stays on one line. */}
              <li className="flex flex-col gap-4 border-b border-line pb-6 [container-type:inline-size] sm:flex-row sm:items-center sm:justify-between">
                <div className={`${row} min-w-0`}>
                  <span className={rowLabel}>Email</span>
                  <a
                    href={`mailto:${email}`}
                    className="group inline-flex min-w-0 items-center gap-2 text-[clamp(0.95rem,calc((100cqw-2.5rem)/13.5),2rem)] leading-tight font-medium tracking-tight whitespace-nowrap sm:text-[clamp(0.95rem,calc((100cqw-22rem)/13.5),2rem)] text-fg transition-colors hover:text-lavender"
                  >
                    {email}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:size-6"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
                <div>
                  <CopyEmailButton email={email} />
                </div>
              </li>

              {/* Socials — only real URLs */}
              {liveSocials.map((s) => (
                <li key={s.label} className={`${row} border-b border-line py-6`}>
                  <span className={rowLabel}>{s.label}</span>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-lg font-medium text-fg transition-colors hover:text-lavender md:text-xl"
                  >
                    {s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                    <span className="sr-only">{opensInNewTab}</span>
                  </a>
                </li>
              ))}

              {/* Location */}
              <li className={`${row} py-6`}>
                <span className={rowLabel}>Based in</span>
                <span className="text-lg text-fg md:text-xl">{location}</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

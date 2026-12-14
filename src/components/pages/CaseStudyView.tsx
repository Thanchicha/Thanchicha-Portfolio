import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PhotoSetSection } from "@/components/case-study/PhotoSetSection";
import { PitchDeck } from "@/components/case-study/PitchDeck";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { getContent } from "@/content";
import { pageMetadata } from "@/content/site";
import { localePath, type Locale } from "@/lib/i18n";
import type { CaseStudySection, Project } from "@/lib/types";

export function caseStudyParams() {
  return getContent("en").projects.map((p) => ({ slug: p.slug }));
}

export function caseStudyMetadata(slug: string, locale: Locale): Metadata {
  const project = getContent(locale).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description:
      project.summary ?? `${project.title} — project by Thanchicha Hempichit.`,
    path: `/work/${project.slug}`,
    locale,
  });
}

/** Characters in the longer line when the title is split into the most even two lines. */
function twoLineLength(title: string): number {
  const words = title.split(/\s+/);
  let best = title.length;
  for (let i = 1; i < words.length; i++) {
    const longer = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
    best = Math.min(best, longer);
  }
  return best;
}

const pad = (n: number) => String(n).padStart(2, "0");
const hasContent = (s: CaseStudySection) =>
  Boolean(s.body?.trim()) ||
  Boolean(s.items?.length) ||
  Boolean(s.groups?.length);

/**
 * Editorial case study. Renders ONLY verified content from src/content/projects.ts:
 * empty fields and sections are hidden, never filled with placeholder copy.
 */
export function CaseStudyView({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const { projects, caseStudyPage: copy } = getContent(locale);
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const sections = project.caseStudy.filter(hasContent);

  const facts = [
    { term: "Role", value: project.role },
    { term: "Type", value: project.kind },
    { term: "Organization", value: project.organization },
    { term: "Event", value: project.event },
    { term: "Recognition", value: project.achievement },
    { term: "Period", value: project.period },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));

  return (
    <article className="container-x pt-[calc(var(--nav-height)+3rem)] pb-24 md:pb-32">
      <FadeIn>
        <Link
          href={localePath(locale, "/work")}
          className="label inline-flex items-center gap-2 text-fg transition-colors hover:text-lavender"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-3.5"
            strokeWidth={1.5}
          />
          {copy.back}
        </Link>
      </FadeIn>

      {/* Hero */}
      <header className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <FadeIn className="flex flex-col gap-6 [container-type:inline-size] lg:col-span-8">
          <p className="label">
            <span className="text-lavender">{pad(index + 1)}</span> —{" "}
            <span className="font-serif text-sm tracking-normal normal-case italic">
              Case study
            </span>
            {project.categories.length > 0 && (
              <> · {project.categories.join(" / ")}</>
            )}
          </p>
          {/* Owner (2026-12-13): the title fits in at most 2 lines, with looser line spacing, on every
              case study. --line = characters in the longer line of the best 2-line split, so the font
              shrinks until that line fits (0.6em ≈ Anton cap width); words never break mid-word. */}
          <h1
            className="display text-[min(clamp(3.25rem,9vw,8rem),calc(100cqw/(var(--line)*0.6)))] leading-[1.02] text-balance"
            style={{ "--line": twoLineLength(project.title) } as CSSProperties}
          >
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="font-serif text-2xl text-lavender italic">
              {project.subtitle}
            </p>
          )}
          {project.summary && (
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              {project.summary}
            </p>
          )}
          {project.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Topics">
              {project.tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          )}
          {project.liveUrl && (
            <ButtonLink
              href={project.liveUrl}
              variant="ghost"
              icon="external"
              className="self-start"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit the live site
              <span className="sr-only"> (opens in a new tab)</span>
            </ButtonLink>
          )}
        </FadeIn>

        {facts.length > 0 && (
          <FadeIn delay={100} className="lg:col-span-4 lg:self-end">
            <dl className="border-t border-line">
              {facts.map((f) => (
                <div
                  key={f.term}
                  className="flex justify-between gap-6 border-b border-line py-4"
                >
                  <dt className="label pt-0.5">{f.term}</dt>
                  <dd className="text-right">
                    {f.term === "Recognition" ? (
                      <span className="text-lavender">{f.value}</span>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        )}
      </header>

      {project.statusNote && (
        <FadeIn className="mt-10">
          <p className="flex items-start gap-3 text-sm text-muted">
            <span
              aria-hidden="true"
              className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet"
            />
            {project.statusNote}
          </p>
        </FadeIn>
      )}

      {/* Lead visual: real thumbnail, or a slim abstract band until visuals exist */}
      <FadeIn className="mt-14">
        <ProjectVisual
          project={project}
          index={index}
          className={
            project.thumbnail
              ? "aspect-[16/9] w-full md:aspect-[21/9]"
              : "aspect-[2/1] w-full md:aspect-[4/1]"
          }
          sizes="100vw"
          priority
        />
      </FadeIn>

      {/* Verified numbers */}
      {project.stats && project.stats.length > 0 && (
        <Reveal className="mt-14">
          <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse border-line py-6 pr-4 odd:border-r md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0 [&:nth-child(even)]:pl-4"
              >
                <dt className="mt-2 text-sm text-muted">{s.label}</dt>
                <dd className="display text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-lavender">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {/* Sections (empty ones are skipped) */}
      {sections.length > 0 ? (
        <div className="mt-20 flex flex-col">
          {sections.map((section, i) => (
            <Reveal key={section.id}>
              <section
                aria-labelledby={`cs-${section.id}`}
                className="grid gap-6 border-t border-line py-10 md:py-14 lg:grid-cols-12 lg:gap-x-6"
              >
                <div className="lg:col-span-4">
                  <p className="label text-lavender">{pad(i + 1)}</p>
                  <h2
                    id={`cs-${section.id}`}
                    className="display mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.95]"
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
                  {section.body && (
                    <p className="text-lg leading-relaxed text-fg/90">
                      {section.body}
                    </p>
                  )}
                  {section.groups && section.groups.length > 0 && (
                    <div className="grid gap-8 sm:grid-cols-2">
                      {section.groups.map((group) => (
                        <div key={group.label}>
                          <h3 className="label text-lavender">{group.label}</h3>
                          <ol className="mt-3 flex flex-col">
                            {group.items.map((item, n) => (
                              <li
                                key={item}
                                className="flex gap-4 border-b border-line py-3 text-fg/90"
                              >
                                <span
                                  aria-hidden="true"
                                  className="font-mono text-sm text-muted tabular-nums"
                                >
                                  {pad(n + 1)}
                                </span>
                                {item}
                              </li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </div>
                  )}
                  {section.items && section.items.length > 0 && (
                    <ul className="grid gap-x-8 sm:grid-cols-2">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 border-b border-line py-3 text-fg/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1 shrink-0 rounded-full bg-violet"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      ) : (
        <FadeIn delay={150} className="mt-20">
          <div className="flex flex-col items-center gap-4 border-y border-line py-14 text-center">
            <p className="label flex items-center gap-2 text-lavender">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-violet"
              />
              {copy.inProgressLabel}
            </p>
            <p className="max-w-md text-muted">{copy.inProgressText}</p>
          </div>
        </FadeIn>
      )}

      {/* Intro video (owner-supplied; nothing but the poster loads until play) */}
      {project.video && (
        <section
          aria-labelledby="cs-video"
          className="mt-20 border-t border-line pt-10 md:pt-14"
        >
          <Reveal>
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                {project.video.context && (
                  <p className="label text-lavender">{project.video.context}</p>
                )}
                <h2
                  id="cs-video"
                  className="display mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.95]"
                >
                  {copy.videoTitle}
                </h2>
              </div>
              {project.video.note && (
                <p className="max-w-md text-muted md:text-right">
                  {project.video.note}
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mx-auto w-full max-w-[calc(72svh*16/9)]">
              <video
                controls
                playsInline
                preload="none"
                poster={project.video.poster}
                aria-label={project.video.label}
                className="aspect-video w-full border border-line bg-surface"
              >
                <source src={project.video.src} type="video/mp4" />
              </video>
            </div>
          </Reveal>
        </section>
      )}

      {/* Product screenshots (owner-supplied), one at a time */}
      {project.screens && project.screens.slides.length > 0 && (
        <section
          aria-labelledby="cs-screens"
          className="mt-20 border-t border-line pt-10 md:pt-14"
        >
          <Reveal>
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <p className="label text-lavender">{project.screens.context}</p>
                <h2
                  id="cs-screens"
                  className="display mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.95]"
                >
                  {copy.screensTitle}
                </h2>
              </div>
              {project.screens.note && (
                <p className="max-w-md text-muted md:text-right">
                  {project.screens.note}
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <PitchDeck
              slides={project.screens.slides}
              label={`${project.title} ${copy.screensTitle}`}
              aspect={project.screens.aspect}
            />
          </Reveal>
        </section>
      )}

      {/* Photos before the deck (owner-provided only) */}
      {project.photoSets
        ?.filter((set) => !set.afterDeck)
        .map((set) => (
          <PhotoSetSection key={set.id} set={set} />
        ))}

      {/* Pitch deck (owner-supplied slides) */}
      {project.deck && project.deck.slides.length > 0 && (
        <section
          aria-labelledby="cs-deck"
          className="mt-20 border-t border-line pt-10 md:pt-14"
        >
          <Reveal>
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <p className="label text-lavender">{project.deck.context}</p>
                <h2
                  id="cs-deck"
                  className="display mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[0.95]"
                >
                  {project.deck.title ?? copy.deckTitle}
                </h2>
              </div>
              {project.deck.note && (
                <p className="max-w-md text-muted md:text-right">
                  {project.deck.note}
                </p>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <PitchDeck
              slides={project.deck.slides}
              aspect={project.deck.aspect}
              label={`${project.title} ${project.deck.title ?? copy.deckTitle}`}
              start={Math.min(
                Math.max((project.deck.startSlide ?? 1) - 1, 0),
                project.deck.slides.length - 1,
              )}
            />
          </Reveal>
        </section>
      )}

      {/* Photos after the deck (owner-provided only) */}
      {project.photoSets
        ?.filter((set) => set.afterDeck)
        .map((set) => (
          <PhotoSetSection key={set.id} set={set} />
        ))}

      {/* Previous / next */}
      <nav
        aria-label="More projects"
        className="mt-20 grid gap-px border-t border-line md:grid-cols-2"
      >
        <AdjacentLink
          project={prev}
          label={copy.previous}
          direction="prev"
          locale={locale}
        />
        <AdjacentLink
          project={next}
          label={copy.next}
          direction="next"
          locale={locale}
        />
      </nav>
    </article>
  );
}

function AdjacentLink({
  project,
  label,
  direction,
  locale,
}: {
  project: Project;
  label: string;
  direction: "prev" | "next";
  locale: Locale;
}) {
  const isNext = direction === "next";
  const Icon = isNext ? ArrowRight : ArrowLeft;
  return (
    <Link
      href={localePath(locale, `/work/${project.slug}`)}
      className={`group flex flex-col gap-3 py-10 ${isNext ? "md:items-end md:text-right" : "border-b border-line md:border-r md:border-b-0 md:pr-8"} ${isNext ? "md:pl-8" : ""}`}
    >
      <span className="label">{label}</span>
      <span
        className={`display flex items-center gap-4 text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] transition-colors group-hover:text-lavender ${isNext ? "" : "flex-row-reverse justify-end"}`}
      >
        {project.title}
        <Icon
          aria-hidden="true"
          className={`size-[0.6em] shrink-0 transition-transform duration-300 ${isNext ? "group-hover:translate-x-2" : "group-hover:-translate-x-2"}`}
          strokeWidth={1.25}
        />
      </span>
    </Link>
  );
}

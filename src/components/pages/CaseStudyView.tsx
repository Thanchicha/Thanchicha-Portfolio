import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
import { twoLineLength } from "@/lib/twoLine";
import type { CaseStudySection } from "@/lib/types";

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
    <article className="container-x pt-[calc(var(--nav-height)+1.25rem)] pb-12 md:pb-16">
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

      {/* Hero: text and facts on the left, cover on the right, all within the first screen (owner 2026-12-14) */}
      <header className="mt-6 grid items-start gap-x-12 gap-y-5 lg:grid-cols-2">
        <FadeIn className="flex flex-col gap-5 [container-type:inline-size] lg:col-start-1 lg:row-start-1">
          <p className="label">
            <span className="text-lavender">{pad(index + 1)}</span> —{" "}
            <span className="font-serif text-sm tracking-normal normal-case italic">
              Case study
            </span>
            {project.categories.length > 0 && (
              <> · {project.categories.join(" / ")}</>
            )}
          </p>
          {/* The title fits in at most 2 lines on every case study. --line = characters in the longer line of
              the best 2-line split, so the font shrinks until that line fits (0.6em ≈ Anton cap width). */}
          <h1
            className="display text-[min(clamp(2.5rem,5.5vw,5rem),calc(100cqw/(var(--line)*0.6)))] leading-[1.02] text-balance"
            style={{ "--line": twoLineLength(project.title) } as CSSProperties}
          >
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="font-serif text-xl text-lavender italic">
              {project.subtitle}
            </p>
          )}
        </FadeIn>

        <FadeIn className="lg:col-start-1 lg:row-start-2">
          <ProjectVisual
            project={project}
            index={index}
            // Owner (2026-12-15): photos with a known size show whole, at their own ratio (no crop).
            className={`w-full border border-line ${project.thumbnail?.width && project.thumbnail.height ? "" : "aspect-[16/9]"}`}
            style={project.thumbnail?.width && project.thumbnail.height ? { aspectRatio: `${project.thumbnail.width} / ${project.thumbnail.height}` } : undefined}
            sizes="(min-width:1024px) 50vw, 100vw"
            priority
          />
        </FadeIn>

        <FadeIn delay={100} className="flex flex-col gap-5 lg:col-start-2 lg:row-start-2">
          {project.summary && (
            <p className="max-w-2xl leading-relaxed text-muted">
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
          {facts.length > 0 && (
            <dl className="mt-1 grid grid-cols-2 gap-px overflow-clip border border-line bg-line sm:grid-cols-3">
              {facts.map((f, fi) => (
                <div
                  key={f.term}
                  className={`bg-bg px-4 py-3 ${fi === facts.length - 1 ? ["", "sm:col-span-3", "sm:col-span-2"][facts.length % 3] : ""}`}
                >
                  <dt className="label">{f.term}</dt>
                  <dd className="mt-1.5 text-sm leading-snug">
                    {f.term === "Recognition" ? (
                      <span className="text-lavender">{f.value}</span>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {project.statusNote && (
            <p className="flex items-start gap-3 text-sm text-muted">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet"
              />
              {project.statusNote}
            </p>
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
      </header>

      {/* Verified numbers */}
      {project.stats && project.stats.length > 0 && (
        <Reveal className="mt-8">
          <dl className="grid grid-cols-2 gap-px overflow-clip border border-line bg-line md:grid-cols-4">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse bg-bg px-5 py-4"
              >
                <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                <dd className="display text-[clamp(1.75rem,3vw,2.5rem)] leading-none text-lavender">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {/* Sections (empty ones are skipped) */}
      {sections.length > 0 ? (
        <div
          className={`mt-8 grid gap-4 ${sections.length >= 3 ? "lg:grid-cols-3" : sections.length === 2 ? "lg:grid-cols-2" : ""}`}
        >
          {sections.map((section, i) => (
            <Reveal key={section.id}>
              <section
                aria-labelledby={`cs-${section.id}`}
                className="flex h-full flex-col gap-3 border border-line bg-surface/40 p-4 md:p-5"
              >
                <div className="flex items-center gap-3 border-b border-line pb-3">
                  <span className="label inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-violet/15 text-lavender">{pad(i + 1)}</span>
                  <h2
                    id={`cs-${section.id}`}
                    className="display text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1]"
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="flex flex-col gap-4">
                  {section.body && (
                    <p className="leading-relaxed text-fg/90">
                      {section.body}
                    </p>
                  )}
                  {section.groups && section.groups.length > 0 && (
                    <div className="grid gap-4">
                      {section.groups.map((group) => (
                        <div key={group.label}>
                          <h3 className="label text-lavender">{group.label}</h3>
                          <ol className="mt-1 flex flex-col">
                            {group.items.map((item, n) => (
                              <li
                                key={item}
                                className="flex gap-3 border-b border-line/60 py-2.5 text-sm leading-relaxed text-fg/90 last:border-b-0"
                              >
                                <span
                                  aria-hidden="true"
                                  className="font-mono text-xs text-muted tabular-nums"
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
                    <ul className={`grid gap-x-8 ${sections.length === 1 ? "sm:grid-cols-2" : ""}`}>
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 border-b border-line/60 py-2.5 text-sm leading-relaxed text-fg/90 last:border-b-0"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1 shrink-0 rounded-full bg-violet"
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
        <FadeIn delay={150} className="mt-8">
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
          className="mt-8 border-t border-line pt-5 md:pt-6"
        >
          <Reveal>
            <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                {project.video.context && (
                  <p className="label text-lavender">{project.video.context}</p>
                )}
                <h2
                  id="cs-video"
                  className="display mt-1 text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1]"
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
            <div className="mx-auto w-full max-w-[calc(36svh*16/9)]">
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
          className="mt-8 border-t border-line pt-5 md:pt-6"
        >
          <Reveal>
            <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <p className="label text-lavender">{project.screens.context}</p>
                <h2
                  id="cs-screens"
                  className="display mt-1 text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1]"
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
          className="mt-8 border-t border-line pt-5 md:pt-6"
        >
          <Reveal>
            <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <p className="label text-lavender">{project.deck.context}</p>
                <h2
                  id="cs-deck"
                  className="display mt-1 text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1]"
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

      {/* Back to all work */}
      <nav aria-label="Back to work" className="mt-10 border-t border-line pt-6">
        <Link
          href={localePath(locale, "/work")}
          className="group inline-flex items-center gap-4"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-6 shrink-0 transition-transform duration-300 group-hover:-translate-x-2"
            strokeWidth={1.25}
          />
          <span className="display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1] transition-colors group-hover:text-lavender">
            {copy.back}
          </span>
        </Link>
      </nav>
    </article>
  );
}

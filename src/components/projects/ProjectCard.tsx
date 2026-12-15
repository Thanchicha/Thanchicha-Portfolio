import Link from "next/link";
import { ArrowUpRight, Award, Users, BriefcaseBusiness, FlaskConical, GraduationCap, Feather, Rocket, Trophy } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { localePath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import type { CSSProperties } from "react";
import { twoLineLength } from "@/lib/twoLine";
import { ProjectVisual } from "./ProjectVisual";

/** Owner (2026-12-14): card titles fit in at most 2 lines; the font shrinks until the longer line of the best split fits. */
const fit = (p: Project) => ({ "--line": twoLineLength(p.title) }) as CSSProperties;

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Heading level inside the page outline. */
  headingLevel?: "h2" | "h3" | "h4";
  locale?: Locale;
}

export const pad = (n: number) => String(n).padStart(2, "0");
export const projectHref = (p: Project, locale: Locale = "en") => localePath(locale, `/work/${p.slug}`);

/**
 * Card shell: the whole card is clickable via a stretched link on the title
 * (so the rest of the text stays readable for screen readers), with a single
 * visible focus ring on the card.
 */
const shell =
  "group relative h-full border border-line bg-surface/40 transition-colors duration-500 hover:border-violet/40 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:-outline-offset-2 has-[a:focus-visible]:outline-violet";

function TitleLink({ project, className, locale }: { project: Project; className: string; locale?: Locale }) {
  return (
    <Link
      href={projectHref(project, locale)}
      className={`outline-none after:absolute after:inset-0 after:z-10 after:content-[''] ${className}`}
    >
      {project.title}
    </Link>
  );
}

function CardFooter({ project }: { project: Project }) {
  return (
    <p aria-hidden="true" className="label mt-auto flex items-center gap-2 pt-2 text-fg transition-colors group-hover:text-lavender">
      {project.caseStudy.length > 0 ? "View case study" : "View project"}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
    </p>
  );
}

function Context({ project }: { project: Project }) {
  return project.role ? <p className="text-sm text-muted">{project.role}</p> : null;
}

const whereIcon = { Startup: Rocket, Internship: BriefcaseBusiness, Experience: Users, Hackathon: Trophy, Academic: GraduationCap, Personal: Feather };

/** Award / result: solid fill so it stays readable on top of a photo, in both themes. */
function AchievementBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span
      className={`inline-flex max-w-[calc(100%-2rem)] items-start gap-1.5 rounded-2xl bg-lavender px-3.5 py-1.5 font-mono text-xs leading-snug font-semibold tracking-[0.08em] text-bg uppercase shadow-[0_6px_24px_rgba(0,0,0,0.35)] ${className}`}
    >
      <Award aria-hidden="true" className="mt-px size-4 shrink-0" strokeWidth={2} />
      {text}
    </span>
  );
}

/** Competition / company / course, shown above the title so it is clear before opening the card. */
function Where({ project }: { project: Project }) {
  if (!project.where) return null;
  const Icon = project.kind ? whereIcon[project.kind] : FlaskConical;
  return (
    <p className="flex items-start gap-2.5 text-base leading-snug font-semibold text-lavender sm:text-lg">
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
      <span>
        {project.where}
        {/* Owner (2026-12-13): every card shows when the project happened. */}
        {project.period && (
          <span className="mt-1 block font-mono text-xs font-normal tracking-[0.12em] text-muted uppercase">
            {project.period}
          </span>
        )}
      </span>
    </p>
  );
}

function Summary({ project, className = "" }: { project: Project; className?: string }) {
  return project.summary ? (
    <p className={`leading-relaxed text-muted ${className}`}>{project.summary}</p>
  ) : (
    <p className={`label text-muted/80 ${className}`}>Details coming soon</p>
  );
}

/** Cards show a few tags; the full list is on the case-study page. */
function Tags({ tags, max = tags.length }: { tags: string[]; max?: number }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.slice(0, max).map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Tier 1 — featured (Cosaki): horizontal split, stats row             */
/* ------------------------------------------------------------------ */
function FeatureCard({ project, index, headingLevel: H = "h3", locale }: ProjectCardProps) {
  return (
    <article className={`${shell} grid lg:grid-cols-[0.8fr_1.2fr]`}>
      <ProjectVisual project={project} index={index} className="aspect-[16/9] sm:aspect-[16/10] lg:aspect-auto lg:h-full" sizes="(min-width:1024px) 30vw, 85vw" />
      <div className="flex flex-col gap-4 p-5 [container-type:inline-size] sm:gap-5 sm:p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="label">
            <span className="text-lavender">{pad(index + 1)}</span> — Featured · {project.categories.slice(0, 2).join(" / ")}
          </p>
        </div>
        <Where project={project} />
        <H className="-mt-1 display text-[min(clamp(3rem,6vw,5.5rem),calc(100cqw/(var(--line)*0.6)))] leading-[0.9]" style={fit(project)}>
          <TitleLink project={project} className="" locale={locale} />
        </H>
        <Context project={project} />
        <Summary project={project} className="max-w-prose" />
        {project.stats && (
          <dl className="grid grid-cols-2 border-y border-line sm:grid-cols-4">
            {project.stats.map((s) => (
              // dt (label) comes first in the DOM for screen readers; flex-col-reverse shows the value on top.
              <div
                key={s.label}
                className="flex flex-col-reverse border-line py-3 pr-3 sm:py-4 odd:border-r even:pl-4 [&:nth-child(-n+2)]:border-b sm:border-r sm:pl-4 sm:first:pl-0 sm:last:border-r-0 sm:[&:nth-child(-n+2)]:border-b-0"
              >
                <dt className="mt-2 text-xs leading-snug text-muted">{s.label}</dt>
                <dd className="display text-[clamp(1.5rem,2.1vw,2.25rem)] leading-none whitespace-nowrap text-lavender">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {/* Tags hidden on phones to keep the card shorter — they are on the case-study page */}
        <div className="hidden sm:block">
          <Tags tags={project.tags} max={4} />
        </div>
        <CardFooter project={project} />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Tier 2 — featured: visual on top, achievement badge                 */
/* ------------------------------------------------------------------ */
function SplitCard({ project, index, headingLevel: H = "h3", locale }: ProjectCardProps) {
  return (
    <article className={`${shell} flex flex-col`}>
      <div className="relative">
        <ProjectVisual project={project} index={index} className="aspect-[2/1]" sizes="(min-width:1024px) 34vw, 80vw" />
        {project.achievement && (
          <AchievementBadge text={project.achievement} className="absolute bottom-4 left-4" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 [container-type:inline-size]">
        <p className="label">
          <span className="text-lavender">{pad(index + 1)}</span> — {project.categories.slice(0, 2).join(" / ")}
        </p>
        <Where project={project} />
        <H className="-mt-1 display text-[min(clamp(2.25rem,3.4vw,3.25rem),calc(100cqw/(var(--line)*0.6)))] leading-[0.95]" style={fit(project)}>
          <TitleLink project={project} className="" locale={locale} />
        </H>
        <Context project={project} />
        <Summary project={project} />
        <Tags tags={project.tags} max={3} />
        <CardFooter project={project} />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Tier 3 — other projects: compact, typographic                        */
/* ------------------------------------------------------------------ */
function CompactCard({ project, index, headingLevel: H = "h3", locale }: ProjectCardProps) {
  const detail = [project.subtitle, project.role].filter(Boolean);
  return (
    <article
      className={`${shell} flex min-h-[22rem] flex-col justify-between overflow-clip p-6`}
      style={{
        background:
          "radial-gradient(80% 60% at 100% 0%, rgba(117,68,216,0.18) 0%, rgba(117,68,216,0) 70%), color-mix(in srgb, var(--surface) 40%, transparent)",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <span aria-hidden="true" className="display text-outline text-[6.5rem] leading-[0.8] transition-colors duration-500 group-hover:[-webkit-text-stroke-color:color-mix(in_srgb,var(--lavender)_60%,transparent)]">
          {pad(index + 1)}
        </span>
        <p className="label text-right">{project.kind ?? "Project"}</p>
      </div>
      <div className="flex flex-col gap-3 [container-type:inline-size]">
        <Where project={project} />
        <H className="display text-[min(clamp(1.9rem,2.4vw,2.4rem),calc(100cqw/(var(--line)*0.6)))] leading-[0.95]" style={fit(project)}>
          <TitleLink project={project} className="" locale={locale} />
        </H>
        {project.achievement && (
          <AchievementBadge text={project.achievement} className="self-start" />
        )}
        {detail.length > 0 && <p className="text-sm text-muted">{detail.join(" · ")}</p>}
        {!project.summary && <p className="label text-muted/80">Details coming soon</p>}
        {project.summary && <Summary project={project} className="text-sm" />}
        <CardFooter project={project} />
      </div>
    </article>
  );
}

export function ProjectCard(props: ProjectCardProps) {
  switch (props.project.tier) {
    case 1:
      return <FeatureCard {...props} />;
    case 2:
      return <SplitCard {...props} />;
    default:
      return <CompactCard {...props} />;
  }
}

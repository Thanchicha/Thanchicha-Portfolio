import Link from "next/link";
import type { Ref } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { secondaryCategories } from "@/lib/skills";
import type { ProjectSlug, Role, Skill, SkillCategory } from "@/lib/types";

export interface ProjectLinkInfo {
  title: string;
  meta?: string;
  /** Locale-aware case-study URL. */
  href: string;
}
export type ProjectLinks = Partial<Record<ProjectSlug, ProjectLinkInfo>>;

interface SkillDetailProps {
  skill: Skill;
  categories: SkillCategory[];
  roles: Role[];
  projectLinks: ProjectLinks;
  noProjectsLabel: string;
  headingId: string;
  headingRef?: Ref<HTMLHeadingElement>;
  onClose: () => void;
}

/** Skill details: shared by the desktop side panel and the mobile bottom sheet. */
export function SkillDetail({
  skill,
  categories,
  roles,
  projectLinks,
  noProjectsLabel,
  headingId,
  headingRef,
  onClose,
}: SkillDetailProps) {
  const primary = categories.find((c) => c.id === skill.categories[0]);
  const secondary = secondaryCategories(skill, categories);
  const skillRoles = roles.filter((r) => skill.roles.includes(r.id));
  const applied = skill.projects.filter((slug) => projectLinks[slug]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <p className="label pt-3">
          {primary && (
            <>
              <span className="text-lavender">{primary.index}</span> — {primary.label}
            </>
          )}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close skill details"
          className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full border border-fg/15 text-fg transition-colors hover:border-violet hover:text-lavender"
        >
          <X aria-hidden="true" className="size-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <h3
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="display text-[clamp(2.25rem,3.2vw,3rem)] leading-[0.92] focus:outline-none"
        >
          {skill.name}
        </h3>
        <p className="leading-relaxed text-muted">{skill.description}</p>
      </div>

      {(skillRoles.length > 0 || secondary.length > 0) && (
        <dl className="flex flex-col gap-4 border-t border-line pt-5">
          {skillRoles.length > 0 && (
            <div className="flex flex-col gap-2">
              <dt className="label">Role focus</dt>
              <dd className="flex flex-wrap gap-2">
                {skillRoles.map((r) => (
                  <Tag key={r.id}>{r.label}</Tag>
                ))}
              </dd>
            </div>
          )}
          {secondary.length > 0 && (
            <div className="flex flex-col gap-2">
              <dt className="label">Also relates to</dt>
              <dd className="flex flex-wrap gap-2">
                {secondary.map((c) => (
                  <Tag key={c.id}>{c.label}</Tag>
                ))}
              </dd>
            </div>
          )}
        </dl>
      )}

      <div className="flex flex-col gap-3 border-t border-line pt-5">
        <h4 className="label">Applied in</h4>
        {applied.length > 0 ? (
          <ul className="flex flex-col">
            {applied.map((slug) => {
              const p = projectLinks[slug]!;
              return (
                <li key={slug} className="border-b border-line last:border-b-0">
                  <Link
                    href={p.href}
                    className="group flex items-center justify-between gap-4 py-3 transition-colors hover:text-lavender"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="display text-2xl leading-none">{p.title}</span>
                      {p.meta && <span className="text-sm text-muted">{p.meta}</span>}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-muted">{noProjectsLabel}</p>
        )}
      </div>
    </div>
  );
}

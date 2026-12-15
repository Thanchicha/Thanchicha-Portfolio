"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/lib/i18n";
import type { Project, ProjectField, ProjectKind } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

type Filter = "all" | ProjectKind | "other";
type FieldFilter = "all" | ProjectField;

/** Fields of work in display order (owner 2026-12-14). */
const FIELD_ORDER: ProjectField[] = ["Business & Strategy", "Finance & Banking", "Product & UX", "Systems & Process", "Data & AI"];

interface WorkGridProps {
  projects: Project[];
  copy: { filterLabel: string; allLabel: string; otherLabel: string };
  locale?: Locale;
}

/** Kinds in display order; only kinds that actually occur become filters. */
const KIND_ORDER: ProjectKind[] = ["Startup", "Internship", "Experience", "Hackathon", "Academic", "Personal"];

const span: Record<Project["tier"], string> = {
  1: "md:col-span-2 lg:col-span-3",
  2: "",
  3: "",
};

const kindOf = (p: Project): Filter => p.kind ?? "other";
const pad = (n: number) => String(n).padStart(2, "0");

/** All projects with a type filter (Startup · Internship · Hackathon · … · Other). */
export function WorkGrid({ projects, copy, locale = "en" }: WorkGridProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [field, setField] = useState<FieldFilter>("all");

  const filters = useMemo(() => {
    const count = (f: Filter) => projects.filter((p) => kindOf(p) === f).length;
    const list: { id: Filter; label: string; count: number }[] = [
      { id: "all", label: copy.allLabel, count: projects.length },
      ...KIND_ORDER.map((k) => ({ id: k as Filter, label: k, count: count(k) })),
      { id: "other", label: copy.otherLabel, count: count("other") },
    ];
    return list.filter((f) => f.count > 0);
  }, [projects, copy.allLabel, copy.otherLabel]);

  const fields = useMemo(
    () =>
      FIELD_ORDER.map((id) => ({ id, count: projects.filter((p) => p.fields?.includes(id)).length })).filter((f) => f.count > 0),
    [projects],
  );

  // Keep each card's number tied to its position in the full list.
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "all" || kindOf(project) === filter)
    .filter(({ project }) => field === "all" || project.fields?.includes(field));

  return (
    <div>
      <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] transition-colors duration-300 ${
                active ? "border-fg bg-fg text-bg" : "border-fg/15 text-fg hover:border-violet/60 hover:bg-purple/10"
              }`}
            >
              {f.label}
              <span aria-hidden="true" className={active ? "text-bg/60" : "text-muted"}>
                {pad(f.count)}
              </span>
            </button>
          );
        })}
      </div>

      <div role="group" aria-label="Filter projects by field" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="label mr-2">Field</span>
        {[{ id: "all" as FieldFilter, label: copy.allLabel }, ...fields.map((f) => ({ id: f.id as FieldFilter, label: f.id }))].map((f) => {
          const active = f.id === field;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setField(f.id)}
              className={`inline-flex h-9 items-center rounded-full border px-4 text-sm transition-colors duration-300 ${
                active ? "border-violet bg-violet/15 text-fg" : "border-fg/15 text-muted hover:border-violet/60 hover:text-fg"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p role="status" className="label mt-6">
        Showing {visible.length} of {projects.length} projects
      </p>

      <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(({ project, index }) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={span[project.tier]}
            >
              <ProjectCard project={project} index={index} headingLevel="h2" locale={locale} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

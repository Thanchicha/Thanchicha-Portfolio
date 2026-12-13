"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LayoutGroup } from "motion/react";
import { filterSkillsByRole, skillGroupsForRole } from "@/lib/skills";
import type { Role, RoleFilter, Skill, SkillCategory } from "@/lib/types";
import { RoleTabs, tabId, type RoleTab } from "./RoleTabs";
import { SkillDetail, type ProjectLinks } from "./SkillDetail";
import { SkillGroups } from "./SkillGroups";

export interface ExplorerCopy {
  allLabel: string;
  allBlurb: string;
  appliedLegend: string;
  emptyPanel: string;
  noProjects: string;
}

interface SkillExplorerProps {
  roles: Role[];
  categories: SkillCategory[];
  skills: Skill[];
  projectLinks: ProjectLinks;
  copy: ExplorerCopy;
}

const PANEL_ID = "skills-tabpanel";
const DESKTOP = "(min-width: 1024px)";

/**
 * Role tabs → grouped skill chips → skill details.
 * Desktop (≥ lg): details in a sticky side panel; focus moves into it, Esc closes
 * and returns focus to the chip. Mobile: details in a native <dialog> bottom sheet
 * (focus trap, Esc, focus restore built in).
 */
export function SkillExplorer({ roles, categories, skills, projectLinks, copy }: SkillExplorerProps) {
  const [role, setRole] = useState<RoleFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelHeadingRef = useRef<HTMLHeadingElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const focusPanelNext = useRef(false);

  const tabs: RoleTab[] = useMemo(
    () => [
      { id: "all", label: copy.allLabel, count: skills.length },
      ...roles.map((r) => ({ id: r.id, label: r.label, count: filterSkillsByRole(skills, r.id).length })),
    ],
    [roles, skills, copy.allLabel],
  );

  const groups = useMemo(() => skillGroupsForRole(skills, categories, role), [skills, categories, role]);

  // A selection hidden by the current role filter is simply not shown (it comes back with its tab).
  const selected = useMemo(() => {
    if (!selectedId) return null;
    const visible = groups.some((g) => g.skills.some((s) => s.id === selectedId));
    return visible ? (skills.find((s) => s.id === selectedId) ?? null) : null;
  }, [groups, skills, selectedId]);

  const blurb = role === "all" ? copy.allBlurb : roles.find((r) => r.id === role)?.blurb;

  // Desktop: move focus into the panel after it renders the chosen skill.
  useEffect(() => {
    if (focusPanelNext.current && selected) {
      focusPanelNext.current = false;
      panelHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [selected]);

  // Sheet: restore page scroll on close; close it if the viewport grows to desktop.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setSheetOpen(false);
      setSelectedId(null);
    };
    const mq = window.matchMedia(DESKTOP);
    const onMq = () => mq.matches && sheet.open && sheet.close();
    sheet.addEventListener("close", onClose);
    mq.addEventListener("change", onMq);
    return () => {
      sheet.removeEventListener("close", onClose);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const onSelect = (skill: Skill, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    if (window.matchMedia(DESKTOP).matches) {
      if (selected?.id === skill.id) {
        setSelectedId(null); // toggle off; focus stays on the chip
        return;
      }
      focusPanelNext.current = true;
      setSelectedId(skill.id);
    } else {
      setSelectedId(skill.id);
      setSheetOpen(true);
      document.documentElement.style.overflow = "hidden";
      sheetRef.current?.showModal();
    }
  };

  const closePanel = () => {
    setSelectedId(null);
    const trigger = triggerRef.current;
    if (trigger?.isConnected) trigger.focus();
  };

  const detailProps = { categories, roles, projectLinks, noProjectsLabel: copy.noProjects };

  return (
    <div>
      <RoleTabs tabs={tabs} active={role} onChange={setRole} panelId={PANEL_ID} />

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10">
        <p className="max-w-xl leading-relaxed text-muted">{blurb}</p>
        <p className="label flex shrink-0 items-center gap-2 md:pt-1.5">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-violet shadow-[0_0_8px_rgba(155,109,255,0.9)]" />
          {copy.appliedLegend}
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-8">
        <div role="tabpanel" id={PANEL_ID} aria-labelledby={tabId(role)} className="lg:col-span-8">
          <LayoutGroup>
            <SkillGroups groups={groups} selectedId={selected?.id ?? null} onSelect={onSelect} appliedLabel={copy.appliedLegend} />
          </LayoutGroup>
        </div>

        {/* Desktop side panel */}
        <div className="hidden lg:col-span-4 lg:block">
          <div
            role="region"
            aria-label="Skill details"
            onKeyDown={(e) => {
              if (e.key === "Escape" && selected) {
                e.stopPropagation();
                closePanel();
              }
            }}
            className="sticky top-[calc(var(--nav-height)+1.5rem)] max-h-[calc(100dvh-var(--nav-height)-3rem)] overflow-y-auto overscroll-contain border border-line bg-surface/60 p-7 backdrop-blur-md"
          >
            {selected ? (
              <SkillDetail
                key={selected.id}
                skill={selected}
                headingId="skill-panel-title"
                headingRef={panelHeadingRef}
                onClose={closePanel}
                {...detailProps}
              />
            ) : (
              <div className="flex min-h-64 flex-col justify-between gap-10">
                <p className="label">Skill details</p>
                <p className="display text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[0.95] text-fg/90">{copy.emptyPanel}</p>
                <p className="label">
                  {skills.length} skills · {categories.length} categories
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile bottom sheet */}
      <dialog
        ref={sheetRef}
        aria-labelledby="skill-sheet-title"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl border-t border-fg/15 bg-surface p-0 text-fg backdrop:bg-bg/70 backdrop:backdrop-blur-sm open:anim-sheet-up lg:hidden"
      >
        <div className="px-5 pt-3 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8">
          <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-fg/20" />
          {sheetOpen && selected && (
            <SkillDetail
              key={selected.id}
              skill={selected}
              headingId="skill-sheet-title"
              onClose={() => sheetRef.current?.close()}
              {...detailProps}
            />
          )}
        </div>
      </dialog>
    </div>
  );
}

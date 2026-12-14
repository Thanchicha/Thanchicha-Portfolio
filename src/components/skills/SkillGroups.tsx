"use client";

import { AnimatePresence, motion } from "motion/react";
import type { SkillGroup } from "@/lib/skills";
import type { Skill } from "@/lib/types";

interface SkillGroupsProps {
  groups: SkillGroup[];
  selectedId: string | null;
  onSelect: (skill: Skill, trigger: HTMLButtonElement) => void;
  appliedLabel: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Skills grouped by primary category. Groups and chips animate in/out when the
 * role filter changes; chips that stay slide to their new position (layout).
 */
export function SkillGroups({ groups, selectedId, onSelect, appliedLabel }: SkillGroupsProps) {
  return (
    <div className="flex flex-col">
      <AnimatePresence initial={false} mode="popLayout">
        {groups.map((group) => (
          <motion.section
            key={group.category.id}
            layout="position"
            aria-labelledby={`skill-cat-${group.category.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.5, ease }}
            className="grid gap-4 border-t border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-6 md:py-7"
          >
            <h3 id={`skill-cat-${group.category.id}`} className="label flex items-baseline gap-2 sm:flex-col sm:gap-1.5">
              <span className="text-lavender">{group.category.index}</span>
              <span className="text-fg">{group.category.label}</span>
              <span aria-hidden="true">({String(group.skills.length).padStart(2, "0")})</span>
            </h3>

            <ul className="flex flex-wrap gap-2">
              <AnimatePresence initial={false} mode="popLayout">
                {group.skills.map((skill) => {
                  const pressed = skill.id === selectedId;
                  const count = skill.projects.length;
                  return (
                    <motion.li
                      key={skill.id}
                      layout
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <button
                        type="button"
                        aria-pressed={pressed}
                        onClick={(e) => onSelect(skill, e.currentTarget)}
                        className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[0.8125rem] sm:h-10 sm:px-4 sm:text-sm transition-colors duration-300 ${
                          pressed
                            ? "border-fg bg-fg text-bg"
                            : "border-fg/15 bg-surface/40 text-fg hover:border-violet/60 hover:bg-purple/10"
                        }`}
                      >
                        {skill.name}
                        {count > 0 && (
                          <span className={`font-mono text-[0.6875rem] ${pressed ? "text-bg/60" : "text-lavender"}`}>
                            <span aria-hidden="true">{count}</span>
                            <span className="sr-only">, {count} {appliedLabel}</span>
                          </span>
                        )}
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </motion.section>
        ))}
      </AnimatePresence>
    </div>
  );
}

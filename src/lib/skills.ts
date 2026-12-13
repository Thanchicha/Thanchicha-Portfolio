// Pure helpers for the Skill Explorer. Data is passed in (no content imports),
// so these stay easy to test and reuse.

import type { CategoryId, RoleFilter, Skill, SkillCategory } from "@/lib/types";

export interface SkillGroup {
  category: SkillCategory;
  skills: Skill[];
}

/** Skills visible for a role tab. "all" returns every skill. */
export function filterSkillsByRole(skills: Skill[], role: RoleFilter): Skill[] {
  if (role === "all") return skills;
  return skills.filter((skill) => skill.roles.includes(role));
}

/** The category a skill renders under (its first category). */
export function primaryCategory(skill: Skill): CategoryId {
  return skill.categories[0];
}

/**
 * Groups skills by PRIMARY category, in category order, dropping empty groups.
 * Each skill appears exactly once.
 */
export function groupSkillsByCategory(skills: Skill[], categories: SkillCategory[]): SkillGroup[] {
  return categories
    .map((category) => ({
      category,
      skills: skills.filter((skill) => primaryCategory(skill) === category.id),
    }))
    .filter((group) => group.skills.length > 0);
}

/** Categories other than the primary one — shown as tags in the skill detail panel. */
export function secondaryCategories(skill: Skill, categories: SkillCategory[]): SkillCategory[] {
  const [, ...rest] = skill.categories;
  return categories.filter((category) => rest.includes(category.id));
}

/** Convenience: filter by role then group. */
export function skillGroupsForRole(
  skills: Skill[],
  categories: SkillCategory[],
  role: RoleFilter,
): SkillGroup[] {
  return groupSkillsByCategory(filterSkillsByRole(skills, role), categories);
}

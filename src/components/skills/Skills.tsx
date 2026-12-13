import { SectionHeader } from "@/components/layout/SectionHeader";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { Reveal } from "@/components/ui/Reveal";
import { sectionIds } from "@/content/navigation";
import { getContent } from "@/content";
import { skills as allSkills } from "@/content/skills";
import { localePath, type Locale } from "@/lib/i18n";
import type { ProjectLinks } from "./SkillDetail";
import { SkillExplorer } from "./SkillExplorer";

// Only the projects some skill links to are sent to the client.
const linked = new Set(allSkills.flatMap((s) => s.projects));
const linksFor = (projects: ReturnType<typeof getContent>["projects"], locale: Locale): ProjectLinks =>
  Object.fromEntries(
    projects
      .filter((p) => linked.has(p.slug))
      .map((p) => [p.slug, { title: p.title, meta: p.role ?? p.kind, href: localePath(locale, `/work/${p.slug}`) }]),
  );

/** 04 — Skills / Toolkit: role-filtered skill explorer. */
export function Skills({ locale = "en" }: { locale?: Locale }) {
  const { projects, roles, categories, skills, skillsSection } = getContent(locale);
  const projectLinks = linksFor(projects, locale);
  const { label, title, intro, ...copy } = skillsSection;
  return (
    <section id={sectionIds.skills} aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
        <GlowOrb className="top-1/3 -right-40" size={560} intensity={0.25} />
      </div>
      <div className="container-x">
        <Reveal>
          <SectionHeader
            index="04"
            label={label}
            id="skills-title"
            title={title}
            aside={<p className="max-w-sm leading-relaxed text-muted md:text-right">{intro}</p>}
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <SkillExplorer roles={roles} categories={categories} skills={skills} projectLinks={projectLinks} copy={copy} />
        </Reveal>
      </div>
    </section>
  );
}

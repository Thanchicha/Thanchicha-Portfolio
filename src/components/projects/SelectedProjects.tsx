import { SectionHeader } from "@/components/layout/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { sectionIds } from "@/content/navigation";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/lib/i18n";
import { ProjectCarousel } from "./ProjectCarousel";

/** 03 — My Projects and Experience (owner renamed it from "Selected Projects", 2026-12-13): header + horizontal carousel (Cosaki first, largest). */
export function SelectedProjects({ locale = "en" }: { locale?: Locale }) {
  const { projects } = getContent(locale);
  return (
    <section id={sectionIds.projects} aria-labelledby="projects-title" className="relative py-24 md:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            index="03"
            label="Projects & Experience"
            id="projects-title"
            title="My Projects and Experience"
            aside={
              <ButtonLink href={localePath(locale, "/work")} variant="text">
                View all projects
              </ButtonLink>
            }
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10 md:mt-12">
          <ProjectCarousel projects={projects} label="My projects and experience" locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}

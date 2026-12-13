import { Contact } from "@/components/contact/Contact";
import { Education } from "@/components/education/Education";
import { Hero } from "@/components/hero/Hero";
import { SelectedProjects } from "@/components/projects/SelectedProjects";
import { Skills } from "@/components/skills/Skills";
import type { Locale } from "@/lib/i18n";

// Homepage: exactly five sections, in this order (CLAUDE.md §1). Nothing else goes here.
export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <Education />
      <SelectedProjects locale={locale} />
      <Skills locale={locale} />
      <Contact locale={locale} />
    </>
  );
}

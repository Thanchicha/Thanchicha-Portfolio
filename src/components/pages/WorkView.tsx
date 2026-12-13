import { SectionHeader } from "@/components/layout/SectionHeader";
import { WorkGrid } from "@/components/projects/WorkGrid";
import { FadeIn } from "@/components/ui/FadeIn";
import { getContent } from "@/content";
import { pagesTh } from "@/content/th";
import { pageMetadata } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export const workMetadata = (locale: Locale) =>
  pageMetadata({
    title: "Work",
    description:
      locale === "th"
        ? pagesTh.workDescription
        : "Projects by Thanchicha Hempichit — startup, internship and hackathon work across business, product and technology.",
    path: "/work",
    locale,
  });

export function WorkView({ locale }: { locale: Locale }) {
  const { projects, workPage } = getContent(locale);
  const { title, intro, ...copy } = workPage;
  return (
    <section aria-labelledby="work-title" className="container-x pt-[calc(var(--nav-height)+6rem)] pb-24 md:pb-32">
      <FadeIn>
        <SectionHeader
          label={`All projects — ${projects.length}`}
          as="h1"
          id="work-title"
          title={title}
          aside={<p className="max-w-sm leading-relaxed text-muted md:text-right">{intro}</p>}
        />
      </FadeIn>

      <FadeIn delay={100} className="mt-14">
        <WorkGrid projects={projects} copy={copy} locale={locale} />
      </FadeIn>
    </section>
  );
}

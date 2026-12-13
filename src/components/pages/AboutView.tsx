import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ButtonLink } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { Tag } from "@/components/ui/Tag";
import { education } from "@/content/education";
import { getContent } from "@/content";
import { pageMetadata } from "@/content/site";
import { pagesTh } from "@/content/th";
import { localePath, type Locale } from "@/lib/i18n";

export const aboutMetadata = (locale: Locale) => {
  const { profile } = getContent(locale);
  return pageMetadata({
    title: "About",
    description:
      locale === "th"
        ? pagesTh.aboutDescription
        : `About ${profile.firstName} ${profile.lastName} — ${education.major} student at ${education.institutionShort}.`,
    path: "/about",
    locale,
  });
};

// Built only from verified content (positioning statement, intro, education, contact).
// TODO(owner): a short personal introduction written by the owner — see content/pages.ts.

export function AboutView({ locale }: { locale: Locale }) {
  const { profile, roles, aboutPage: copy, opensInNewTab } = getContent(locale);
  const socials = Object.values(profile.socials).filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <section aria-labelledby="about-title" className="container-x pt-[calc(var(--nav-height)+6rem)] pb-24 md:pb-32">
      <FadeIn>
        <SectionHeader
          label={`${profile.firstName} ${profile.lastName}`}
          as="h1"
          id="about-title"
          title={
            <>
              About <span className="font-serif tracking-normal text-lavender normal-case italic">me</span>
            </>
          }
        />
      </FadeIn>

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-x-6">
        {/* Positioning */}
        <FadeIn delay={100} className="lg:col-span-7">
          <p className="display text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] text-fg">
            {profile.headline[0]}
            <br />
            <span className="bg-gradient-to-r from-lavender to-violet bg-clip-text text-transparent">{profile.headline[1]}</span>
          </p>
          <p className="label mt-8 text-lavender">{profile.supporting}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/85">{profile.intro}</p>

          <div className="mt-10 flex flex-col gap-3">
            <h2 className="label">{copy.focusLabel}</h2>
            <ul className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <li key={r.id}>
                  <Tag>{r.label}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* Facts */}
        <FadeIn delay={200} className="flex flex-col gap-12 lg:col-span-4 lg:col-start-9">
          <div>
            <h2 className="label">{copy.educationLabel}</h2>
            <dl className="mt-4 border-t border-line">
              {[
                { term: "University", value: `${education.institution} (${education.institutionShort})` },
                { term: "School", value: education.school },
                { term: "Degree", value: `${education.degree}, ${education.major}` },
                { term: "Period", value: education.period },
                { term: "GPAX", value: `${education.gpax.value} / ${education.gpax.scale}` },
                ...education.honors.map((h) => ({ term: "Scholarship", value: `${h.title}, ${h.period}` })),
              ].map((f) => (
                <div key={f.term} className="flex flex-col gap-1 border-b border-line py-4">
                  <dt className="label">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="label">{copy.contactLabel}</h2>
            <ul className="mt-4 flex flex-col border-t border-line">
              <li className="border-b border-line">
                <a href={`mailto:${profile.email}`} className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-lavender">
                  {profile.email}
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label} className="border-b border-line">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-lavender"
                  >
                    {s.label}
                    <span className="sr-only">{opensInNewTab}</span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 border-b border-line py-4 text-muted">{profile.location}</li>
            </ul>
            <div className="mt-8">
              <ButtonLink href={localePath(locale, "/work")}>See my work</ButtonLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

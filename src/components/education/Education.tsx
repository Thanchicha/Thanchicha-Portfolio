import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { education } from "@/content/education";
import { sectionIds } from "@/content/navigation";

/**
 * 02 — Education. Compact editorial block (not a card):
 * header on the left; institution, hairline meta grid and two highlights
 * (GPAX, scholarship) on the right. Deliberately quieter than Hero and Projects.
 */
export function Education() {
  const meta = [
    { term: "School", value: education.school },
    { term: "Degree", value: `${education.degree} — ${education.major}` },
    { term: "Period", value: education.period },
  ];

  return (
    <section
      id={sectionIds.education}
      aria-labelledby="education-title"
      className="relative py-24 md:py-32"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
        <Reveal className="lg:col-span-4">
          <SectionHeader index="02" label="Education" id="education-title" title="Education" size="md" />
        </Reveal>

        <div className="flex flex-col lg:col-span-8">
          {/* Institution */}
          <Reveal delay={0.05} className="flex flex-col items-start gap-4">
            <p className="label">Institution</p>
            <h3 className="display max-w-[18ch] text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[0.95]">
              {education.institution}
            </h3>
            <Tag tone="accent">{education.institutionShort}</Tag>
          </Reveal>

          {/* Meta grid with hairline dividers */}
          <Reveal delay={0.12}>
            <dl className="mt-10 grid border-t border-line sm:grid-cols-3">
              {meta.map(({ term, value }) => (
                <div
                  key={term}
                  className="border-b border-line py-5 sm:border-r sm:border-b-0 sm:px-5 sm:first:pl-0 sm:last:border-r-0"
                >
                  <dt className="label">{term}</dt>
                  <dd className="mt-2 leading-snug text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Highlights */}
          <Reveal delay={0.2}>
            <div className="grid border-y border-line sm:grid-cols-2">
              <div className="py-8 sm:border-r sm:border-line sm:pr-8">
                <p className="label">GPAX</p>
                <p className="mt-3 flex items-baseline gap-3">
                  <span className="display bg-gradient-to-br from-fg via-lavender to-violet bg-clip-text text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.85] text-transparent">
                    {education.gpax.value}
                  </span>
                  <span className="font-mono text-sm text-muted">/ {education.gpax.scale}</span>
                </p>
              </div>

              {education.honors.map((honor) => (
                <div
                  key={honor.title}
                  className="flex flex-col justify-between gap-4 border-t border-line py-8 sm:gap-6 sm:border-t-0 sm:pl-8"
                >
                  <p className="label">Scholarship</p>
                  <div>
                    <p className="flex items-start gap-3 text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-medium">
                      <span aria-hidden="true" className="mt-[0.45em] size-2 shrink-0 rounded-full bg-violet shadow-[0_0_16px_4px_rgba(155,109,255,0.45)]" />
                      {honor.title}
                    </p>
                    <p className="label mt-3 pl-5">{honor.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

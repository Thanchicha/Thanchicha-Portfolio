import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { localePath, locales } from "@/lib/i18n";

// Static export: generated once at build time.
export const dynamic = "force-static";

/** Every page in both languages (English at "/", Thai under "/th"), each listing its alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [path: string, priority: number][] = [
    ["/", 1],
    ["/work", 0.8],
    // Projects with a written case study rank above "in progress" pages.
    ...projects.map((p): [string, number] => [`/work/${p.slug}`, p.caseStudy.length > 0 ? 0.7 : 0.4]),
    ["/about", 0.6],
  ];

  return locales.flatMap((locale) =>
    pages.map(([path, priority]) => ({
      url: `${site.url}${localePath(locale, path)}`,
      changeFrequency: "monthly" as const,
      // The Thai copy ranks a little below the English original.
      priority: locale === "en" ? priority : Math.round(priority * 0.9 * 10) / 10,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${localePath(l, path)}`])),
      },
    })),
  );
}

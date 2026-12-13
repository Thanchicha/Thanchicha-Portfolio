import type { Metadata } from "next";
import { localePath, type Locale } from "@/lib/i18n";
import { profile } from "./profile";
import { pagesTh } from "./th";

// Site-wide SEO settings.
//
// TODO(owner): the production domain. Set NEXT_PUBLIC_SITE_URL at build time
// (e.g. in the host's environment variables) once the domain is decided.
// Until then absolute URLs (sitemap, canonical, Open Graph) point at localhost.
const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const name = `${profile.firstName} ${profile.lastName}`;

export const site = {
  url,
  name,
  defaultTitle: `${name} — Business × Technology`,
  description:
    "Portfolio of Thanchicha Hempichit, Digital Service Innovation student at KMUTT, connecting business, people, data and technology.",
  locale: "en_US",
  themeColor: "#09090d",
  themeColorLight: "#f6f4fa",
  /** Shared social preview image (public/og.png, 1200×630). */
  ogImage: {
    url: "/og.png",
    width: 1200,
    height: 630,
    alt: `${name} — Business × Technology portfolio`,
  },
};

/**
 * Per-page metadata: title, description, canonical URL, hreflang alternates and matching Open Graph fields.
 * `path` is the English path ("/work"); the Thai page lives at localePath("th", path).
 */
export function pageMetadata({
  title,
  description,
  path,
  locale = "en",
}: {
  title?: string;
  description?: string;
  path: string;
  locale?: Locale;
}): Metadata {
  description ??= locale === "th" ? pagesTh.siteDescription : site.description;
  const url = localePath(locale, path);
  const fullTitle = title ? `${title} — ${site.name}` : site.defaultTitle;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: { en: path, th: localePath("th", path), "x-default": path },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: locale === "th" ? "th_TH" : site.locale,
      url,
      title: fullTitle,
      description,
      // Set explicitly: a page's openGraph object replaces the parent's, images included.
      images: [site.ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [site.ogImage] },
  };
}

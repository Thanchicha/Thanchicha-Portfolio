// Two languages: English at "/", Thai under "/th" (owner decision 2026-12-13).
// Big display type, names, buttons and skill names stay English in both; Thai is used
// for descriptive sentences (see src/content/th.ts).

export type Locale = "en" | "th";

export const locales: Locale[] = ["en", "th"];

/** "/work" → "/th/work" for Thai; "/" → "/th". English paths are unchanged. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/th" : `/th${path}`;
}

/** Link to a homepage section from any page, e.g. "/#projects" or "/th#projects". */
export function sectionPath(locale: Locale, section: string): string {
  return `${localePath(locale, "/")}#${section}`;
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/th" || pathname.startsWith("/th/") ? "th" : "en";
}

/** "/th/work" → "/work", "/th" → "/". English paths are unchanged. */
export function stripLocale(pathname: string): string {
  return localeFromPath(pathname) === "th" ? pathname.slice(3) || "/" : pathname;
}

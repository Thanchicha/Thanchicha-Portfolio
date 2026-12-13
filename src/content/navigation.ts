// Navigation config. `section` = homepage section id (scrolls there);
// `href` = separate route. Homepage section ids are the single source for anchors.

export const sectionIds = {
  home: "home",
  education: "education",
  projects: "projects",
  skills: "skills",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export type NavItemId = "home" | "work" | "about" | "contact";

export interface NavItem {
  id: NavItemId;
  label: string;
  section?: SectionId;
  href?: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", section: "home" },
  { id: "work", label: "Work", section: "projects" },
  { id: "about", label: "About", href: "/about" },
  { id: "contact", label: "Contact", section: "contact" },
];

/** Which nav item is highlighted while each homepage section is in view. */
export const sectionToNavItem: Record<SectionId, NavItemId> = {
  home: "home",
  education: "home",
  projects: "work",
  skills: "work",
  contact: "contact",
};

/** Routes that highlight a nav item when you're on them. */
export function navItemForPath(pathname: string): NavItemId | null {
  if (pathname.startsWith("/work")) return "work";
  if (pathname.startsWith("/about")) return "about";
  return null;
}

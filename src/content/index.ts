import type { Locale } from "@/lib/i18n";
import type { Profile, Project, Role, Skill } from "@/lib/types";
import { aboutPage, caseStudyPage, notFoundPage, workPage } from "./pages";
import { profile } from "./profile";
import { projects } from "./projects";
import { categories, roles, skills, skillsSection } from "./skills";
import { pagesTh, profileTh, projectsTh, roleBlurbsTh, skillDescriptionsTh, skillsSectionTh } from "./th";

// Locale-aware content. English is the source of truth; Thai (src/content/th.ts) only
// overrides descriptive text, so facts, ids, order and links are always identical.

function thaiProfile(): Profile {
  return {
    ...profile,
    intro: profileTh.intro,
    contact: { ...profile.contact, text: profileTh.contactText },
    portrait: profile.portrait && { ...profile.portrait, alt: profileTh.portraitAlt },
    portraitCutout: profile.portraitCutout && { ...profile.portraitCutout, alt: profileTh.portraitAlt },
  };
}

function thaiProject(p: Project): Project {
  const t = projectsTh[p.slug];
  if (!t) return p;
  return {
    ...p,
    summary: t.summary ?? p.summary,
    statusNote: t.statusNote ?? p.statusNote,
    achievement: t.achievement ?? p.achievement,
    thumbnail: p.thumbnail && { ...p.thumbnail, alt: t.thumbnailAlt ?? p.thumbnail.alt },
    photoSets: p.photoSets?.map((set) => {
      const o = t.photoSets?.[set.id];
      return o
        ? { ...set, note: o.note ?? set.note, images: set.images.map((img, i) => ({ ...img, ...o.images?.[i] })) }
        : set;
    }),
    video: p.video && { ...p.video, label: t.video?.label ?? p.video.label, note: t.video?.note ?? p.video.note },
    deck: p.deck && {
      ...p.deck,
      note: t.deck?.note ?? p.deck.note,
      slides: p.deck.slides.map((s, i, all) => {
        const title = t.deck?.slideTitles?.[i];
        return title ? { ...s, caption: title, alt: `สไลด์ ${i + 1} จาก ${all.length}: ${title}` } : s;
      }),
    },
    screens: p.screens && {
      ...p.screens,
      note: t.screens?.note ?? p.screens.note,
      slides: p.screens.slides.map((s, i) => ({ ...s, ...t.screens?.slides?.[i] })),
    },
    stats: p.stats?.map((s, i) => ({ ...s, label: t.statLabels?.[i] ?? s.label })),
    caseStudy: p.caseStudy.map((s) => {
      const o = t.sections?.[s.id];
      return o ? { ...s, body: o.body ?? s.body, items: o.items ?? s.items, groups: o.groups ?? s.groups } : s;
    }),
  };
}

const th = {
  profile: thaiProfile(),
  projects: projects.map(thaiProject),
  skills: skills.map((s): Skill => ({ ...s, description: skillDescriptionsTh[s.id] ?? s.description })),
  roles: roles.map((r): Role => ({ ...r, blurb: roleBlurbsTh[r.id] ?? r.blurb })),
  categories,
  skillsSection: { ...skillsSection, ...skillsSectionTh },
  workPage: { ...workPage, intro: pagesTh.workIntro },
  caseStudyPage: { ...caseStudyPage, inProgressText: pagesTh.inProgressText },
  aboutPage: { ...aboutPage, intro: pagesTh.aboutIntro },
  notFoundPage: { ...notFoundPage, text: pagesTh.notFoundText },
  opensInNewTab: pagesTh.opensInNewTab,
};

const en: typeof th = {
  profile,
  projects,
  skills,
  roles,
  categories,
  skillsSection,
  workPage,
  caseStudyPage,
  aboutPage,
  notFoundPage,
  opensInNewTab: "(opens in a new tab)",
};

export type SiteContent = typeof th;

export function getContent(locale: Locale): SiteContent {
  return locale === "th" ? th : en;
}

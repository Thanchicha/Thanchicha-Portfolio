// Shared content types. All site copy lives in src/content/* and must follow
// the accuracy rules in CLAUDE.md §1 — facts only from the brief or the owner.

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export interface SocialLink {
  label: string;
  /** null = owner hasn't provided it yet → the link is hidden. Never invent URLs. */
  href: string | null;
}

export interface Profile {
  firstName: string;
  lastName: string;
  /** Two-line hero statement. */
  headline: [string, string];
  supporting: string;
  intro: string;
  /** Professional interest labels shown in the hero (max 3). */
  heroRoles: string[];
  /** Small metadata shown around the hero. */
  meta: string[];
  location: string;
  email: string;
  socials: {
    linkedin: SocialLink;
    github: SocialLink;
  };
  contact: {
    headline: string;
    text: string;
  };
  /** Owner's real portrait. Undefined → designed placeholder. Never use a generated/stock face. */
  portrait?: { src: string; alt: string };
  /**
   * Same photo with the background removed (transparent PNG/WebP). Used by the hero
   * so the portrait sits directly in the violet light. Undefined → hero uses `portrait` with soft masked edges.
   */
  portraitCutout?: { src: string; alt: string };
  /** Text for the rotating circular badge. */
  badgeText: string;
  monogram: string;
}

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export interface Education {
  institution: string;
  institutionShort: string;
  school: string;
  degree: string;
  major: string;
  period: string;
  gpax: { value: string; scale: string };
  honors: { title: string; period: string }[];
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** Every project slug. Skills can only link to slugs listed here (checked by TypeScript). */
export type ProjectSlug =
  | "cosaki"
  | "smartprocure"
  | "smart-adviser"
  | "hello-world-hippo"
  | "paw-guardian"
  | "sun-sola"
  | "suan-thonburi-rom-park-safety"
  | "brownie-business"
  | "mai-bin-karaoke"
  | "opportunity-list"
  | "kepa-karaoke"
  | "humanica-gen-z-hr"
  | "tham-fun-clinic-hr"
  | "tsb-go-plus"
  | "requisio"
  | "getaway-leave-app"
  | "tangmod"
  | "stem-graduates-dashboard"
  | "natural-sites-dashboard"
  | "ujm-healthy-food-app"
  | "ujm-travel-booking"
  | "ujm-fruit-market"
  | "water-order-bpmn"
  | "rubber-data-ai-pipeline"
  | "thailand-post-transformation"
  | "blockbuster-vs-netflix"
  | "ai-agriculture-report"
  | "tech-trends-2026-report"
  | "buildit-rental-bpmn"
  | "cafe-sales-dashboard"
  | "sitsum"
  | "song-wat-tourism-research"
  | "inthanin"
  | "my-bubble-tea-journey"
  | "unicost-thailand"
  | "project-signal"
  | "sit-camp-ta"
  | "sit-festival-booth"
  | "reborn-as-foi-thong"
  | "internet-for-learning"
  | "focus-room"
  | "sit-sticker-line"
  | "https-trust-provenance"
  | "starbucks-senior-app-adoption"
  | "noodle-plus"
  | "new-year-road-accidents"
  | "skybus-bangkok-2100"
  | "pm25-air-guardian";
// "ai-investment-news-automation" removed from the site by the owner (2026-12-13); its content is in git history (commit 3d10f2a).

/** Used for the category filter on /work. Unknown → leave undefined (shown as "Other"). */
export type ProjectKind = "Startup" | "Internship" | "Experience" | "Hackathon" | "Academic" | "Personal";

/** 1 = hero card (Cosaki only), 2 = featured, 3 = other. */
export type ProjectTier = 1 | 2 | 3;

export interface ProjectStat {
  value: string;
  label: string;
}

export type CaseStudySectionId =
  | "context"
  | "problem"
  | "research"
  | "insights"
  | "approach"
  | "contribution"
  | "solution"
  | "how-it-works"
  | "learnings"
  | "business"
  | "go-to-market"
  | "status"
  | "outcomes";

export interface CaseStudySection {
  id: CaseStudySectionId;
  title: string;
  body?: string;
  items?: string[];
  /** Labelled, numbered lists side by side, e.g. problems per user group. */
  groups?: { label: string; items: string[] }[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position for crops, e.g. "50% 70%" (default centre). */
  position?: string;
  /** Mosaic photo sets: cell size (feature 2×2, wide 2×1, tall 1×2; default 1×1). */
  span?: "feature" | "wide" | "tall";
  /** Portrait image: spans two rows in a case-study photo set. */
  tall?: boolean;
  /** Intrinsic size — required by the "print" layout, which never crops. */
  width?: number;
  height?: number;
  /** Slide viewers only: play this MP4 (under /public) in the slide; `src` becomes its poster. */
  video?: string;
}

/** A presentation shown as a slide viewer on the case-study page (owner-supplied). */
export interface ProjectDeck {
  /** Section heading; default "Pitch deck". */
  title?: string;
  /** Where / when it was presented, e.g. "Final pitch · SIT Innoventure 2026". */
  context: string;
  /** One line about the deck. */
  note?: string;
  /** Slide images in order; `alt` = the slide's content in words. */
  slides: ProjectImage[];
  /** Slide shown first (1-based); visitors can still go back to slide 1. Default 1. */
  startSlide?: number;
  /** CSS aspect-ratio of the slides, e.g. "1131 / 1600" for A4 portrait pages. Default 16 / 9. */
  aspect?: string;
}

/** Owner-supplied screenshots of a product, shown one at a time in a slider (same component as the pitch deck). */
export interface ProjectScreens {
  /** e.g. "Final version · sun-sola-marketplace.vercel.app" */
  context: string;
  note?: string;
  /** All images must share one size; `caption` = what the screen shows. */
  slides: ProjectImage[];
  /** CSS aspect-ratio of the images, e.g. "1600 / 881". Default 16 / 9. */
  aspect?: string;
}

/** A titled group of owner-supplied photos on the case-study page. */
export interface PhotoSet {
  /** Stable id (Thai overrides are keyed by it). */
  id: string;
  /** Section heading (stays English). */
  title: string;
  /** Small label above the heading, e.g. the event. */
  context?: string;
  note?: string;
  images: ProjectImage[];
  /** Render after the pitch deck instead of before it. */
  afterDeck?: boolean;
  /**
   * "print": posters/brochures with small text — never cropped, first image on the left, the rest
   * stacked on the right, each opens full size in a new tab.
   * "diagrams": diagrams and tables, never cropped, 2 per row (1 on phones, or 1 when alone), with captions.
   * "screens": app screen designs shown whole (never cropped), 8 per row (4 on tablets, 2 on phones).
   */
  layout?: "print" | "screens" | "diagrams" | "row"; // "row" = the default justified rows
}

/** A self-hosted video on the case-study page (owner-supplied). */
export interface ProjectVideo {
  /** File under /public, H.264 MP4 with the moov atom first so it streams. */
  src: string;
  /** Still shown before play (also the only thing loaded until play). */
  poster: string;
  /** What the video shows, for screen readers. */
  label: string;
  /** Small label above the heading, e.g. the length. */
  context?: string;
  note?: string;
}

/** Work-page filter by field of work (owner 2026-12-14). */
export type ProjectField = "Business & Strategy" | "Finance & Banking" | "Product & UX" | "Systems & Process" | "Data & AI";

export interface Project {
  /** Fields of work (a project may have several), used by the second filter row on /work. Set in projects.ts (`fieldsBySlug`). */
  fields?: ProjectField[];
  slug: ProjectSlug;
  title: string;
  /** Short descriptor shown under the title, e.g. "Classroom Booking". */
  subtitle?: string;
  kind?: ProjectKind;
  /** Display categories, e.g. ["Startup", "Product Strategy"]. */
  categories: string[];
  /** Official role/title. Undefined until the owner confirms it. */
  role?: string;
  organization?: string;
  /**
   * Where the project happened, shown above the title on cards so a visitor sees the competition /
   * company / course before opening it, e.g. "AXTRA MILE Hackathon 2025 · CP AXTRA". Proper names: stays English.
   */
  where?: string;
  event?: string;
  achievement?: string;
  period?: string;
  /**
   * Sort key, "YYYY-MM" (or "YYYY" when only the year is known): the project's start. Lists show each type
   * (Startup → Internship → Hackathon → Academic) newest first. Undefined → last in its type.
   */
  date?: string;
  /**
   * Academic projects only (owner, 2026-12-13): sorted by how big the project is, not by date.
   * 1 = biggest, shown first.
   */
  academicRank?: number;
  /** One sentence. Undefined → card shows "Details coming soon". */
  summary?: string;
  tags: string[];
  tier: ProjectTier;
  thumbnail?: ProjectImage;
  stats?: ProjectStat[];
  /** Honest status line, e.g. that a concept is not a live product. */
  statusNote?: string;
  /** Owner-supplied URL of a working version (shown as a button on the case study). Never invent one. */
  liveUrl?: string;
  /** Case-study sections in display order. Empty → "case study in progress" state. */
  caseStudy: CaseStudySection[];
  photoSets?: PhotoSet[];
  deck?: ProjectDeck;
  screens?: ProjectScreens;
  video?: ProjectVideo;
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type RoleId = "ba" | "fin" | "da" | "product" | "sa";
export type RoleFilter = RoleId | "all";

export interface Role {
  id: RoleId;
  label: string;
  short: string;
  /** One-line framing shown when the tab is active. */
  blurb: string;
}

export type CategoryId =
  | "business-product"
  | "data-analytics"
  | "technical-systems"
  | "research-ux"
  | "delivery-collab"
  | "tools-tech";

export interface SkillCategory {
  id: CategoryId;
  index: string; // "01"…"06"
  label: string;
}

export interface Skill {
  id: string;
  name: string;
  /** One sentence describing the skill (not a proficiency claim). */
  description: string;
  /** First entry = primary category (where it renders). Others appear as tags in the detail panel. */
  categories: [CategoryId, ...CategoryId[]];
  /** Role filters that include this skill. Empty → only visible under "All Skills". */
  roles: RoleId[];
  /** Projects where the skill was genuinely applied — ONLY owner-confirmed / brief-stated usage. */
  projects: ProjectSlug[];
}

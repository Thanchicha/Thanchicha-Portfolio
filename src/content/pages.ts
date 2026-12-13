// Copy for secondary pages (/work, /work/[slug], /about, 404).
// UI microcopy only — no claims about the owner beyond the brief.

export const workPage = {
  title: "Work",
  // DRAFT(owner-review)
  intro: "Startup, internship and hackathon projects across business, product and technology.",
  filterLabel: "Filter projects by type",
  allLabel: "All",
  /** Label for projects whose type the owner hasn't confirmed yet. */
  otherLabel: "Other",
};

export const caseStudyPage = {
  back: "All work",
  inProgressLabel: "Case study in progress",
  inProgressText: "More detail on this project is being prepared. Only confirmed facts are shown here for now.",
  next: "Next project",
  previous: "Previous project",
  deckTitle: "Pitch deck",
  screensTitle: "Website screens",
  videoTitle: "Intro video",
};

export const aboutPage = {
  title: "About",
  // Owner's own words, from her previous portfolio's About section (owner-supplied, 2026-12-13).
  intro:
    "I work at the intersection of business, users, data, and technology. I enjoy turning complex problems into clear product direction, aligning people around practical decisions, and helping teams move from an idea to a solution that creates measurable value.",
  focusLabel: "Areas of interest",
  educationLabel: "Education",
  contactLabel: "Get in touch",
};

export const notFoundPage = {
  label: "Error 404",
  title: "Page not found",
  text: "The page you're looking for doesn't exist or has moved.",
  home: "Back to home",
  work: "See all work",
};

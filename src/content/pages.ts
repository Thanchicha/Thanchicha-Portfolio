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
  videoTitle: "Intro video",
};

export const aboutPage = {
  title: "About",
  // TODO(owner): replace with a short introduction written by the owner.
  // Until then the page shows only the verified positioning statement + education.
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

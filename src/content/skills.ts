import type { Role, Skill, SkillCategory } from "@/lib/types";

// Source: docs/MASTER_PROMPT.md §7.
//
// Rules (CLAUDE.md §1, §5):
// - Each skill is listed ONCE. `categories[0]` is where it renders; the rest show as tags.
// - `roles` follow the role lists in the brief exactly.
// - `projects` only where the brief states the skill was used. Everything else stays empty
//   until the owner confirms it — never guess.
// - `description` = what the skill is (one sentence), NOT a proficiency claim.
//   DRAFT(owner-review): all descriptions except Requirement Definition (verbatim from brief)
//   were drafted by Claude and need the owner's approval.
// - TODO(owner): remove any skill the owner cannot genuinely support.

/** Copy for the homepage Skills section (04). */
export const skillsSection = {
  label: "Skills / Toolkit",
  title: "Skills & Toolkit",
  intro:
    "Choose a role to filter the toolkit, then select a skill to see what it means and where it was applied.",
  allLabel: "All Skills",
  // DRAFT(owner-review)
  allBlurb:
    "Everything in the toolkit — business, data, product and systems — each skill listed once.",
  appliedLegend: "Applied in a project",
  emptyPanel: "Select a skill to see what it means and where it was applied.",
  noProjects: "Project examples coming soon",
};

export const roles: Role[] = [
  {
    id: "ba",
    label: "Business Analyst",
    short: "BA",
    // DRAFT(owner-review)
    blurb:
      "Understanding business needs and turning them into clear requirements and processes.",
  },
  {
    id: "da",
    label: "Data Analyst",
    short: "DA",
    // DRAFT(owner-review)
    blurb: "Turning data and research into insights that support decisions.",
  },
  {
    id: "product",
    label: "Product Development",
    short: "PD",
    // DRAFT(owner-review)
    blurb:
      "Shaping what to build, for whom, and why — from discovery to validation.",
  },
  {
    id: "sa",
    label: "System Analyst",
    short: "SA",
    // DRAFT(owner-review)
    blurb:
      "Translating requirements into structured systems, data and workflows.",
  },
];

export const categories: SkillCategory[] = [
  { id: "business-product", index: "01", label: "Business & Product" },
  { id: "data-analytics", index: "02", label: "Data & Analytics" },
  { id: "technical-systems", index: "03", label: "Technical & Systems" },
  { id: "research-ux", index: "04", label: "Research & UX" },
  { id: "delivery-collab", index: "05", label: "Delivery & Collaboration" },
  { id: "tools-tech", index: "06", label: "Tools & Technology" },
];

export const skills: Skill[] = [
  /* ---------------- 01 — Business & Product ---------------- */
  {
    id: "product-development",
    name: "Product Development",
    description:
      "Taking a product idea from problem and concept toward something users can test.",
    categories: ["business-product"],
    roles: ["product"],
    projects: [],
  },
  {
    id: "requirement-definition",
    name: "Requirement Definition",
    description:
      "Translating user and business needs into structured requirements and workflows.",
    categories: ["business-product", "technical-systems"],
    roles: ["ba", "product", "sa"],
    projects: ["cosaki", "smartprocure"],
  },
  {
    id: "product-strategy",
    name: "Product Strategy",
    description:
      "Deciding a product's direction based on user problems, business goals and constraints.",
    categories: ["business-product"],
    roles: ["product"],
    projects: ["cosaki", "smart-adviser"], // brief: "Product direction"; category "Product Strategy"
  },
  {
    id: "prioritization",
    name: "Prioritization",
    description:
      "Ranking problems and features by value and effort to decide what comes first.",
    categories: ["business-product"],
    roles: ["product"],
    projects: [],
  },
  {
    id: "business-model-exploration",
    name: "Business Model Exploration",
    description:
      "Exploring how a product creates, delivers and captures value for each stakeholder.",
    categories: ["business-product"],
    roles: ["ba"],
    projects: ["cosaki", "mai-bin-karaoke"],
  },
  {
    id: "financial-planning-roi",
    name: "Financial Planning & ROI",
    description:
      "Estimating costs, returns and feasibility to support business decisions.",
    categories: ["business-product", "data-analytics"],
    roles: [],
    projects: ["smart-adviser"],
  },
  {
    id: "stakeholder-alignment",
    name: "Stakeholder Alignment",
    description:
      "Bringing users, partners and teams to a shared understanding of goals and requirements.",
    categories: ["business-product", "delivery-collab"],
    roles: ["ba"],
    projects: [],
  },
  {
    id: "business-process-analysis",
    name: "Business Process Analysis",
    description:
      "Examining how work currently flows to find gaps, friction and improvement opportunities.",
    categories: ["business-product"],
    roles: ["ba"],
    projects: [],
  },
  {
    id: "workflow-mapping",
    name: "Workflow Mapping",
    description:
      "Visualising step-by-step processes between users, systems and teams.",
    categories: ["business-product", "technical-systems"],
    roles: ["ba"],
    projects: ["cosaki", "smartprocure"],
  },
  {
    id: "problem-analysis",
    name: "Problem Analysis",
    description:
      "Breaking a problem down to its root causes before jumping to solutions.",
    categories: ["business-product"],
    roles: ["ba"],
    projects: ["smart-adviser", "suan-thonburi-rom-park-safety"],
  },
  {
    id: "product-validation",
    name: "Product Validation",
    description:
      "Testing whether a product idea solves a real problem before investing further.",
    categories: ["business-product", "research-ux"],
    roles: ["product"],
    projects: [],
  },

  /* ---------------- 02 — Data & Analytics ---------------- */
  {
    id: "data-analysis",
    name: "Data Analysis",
    description: "Exploring and summarising data to answer business questions.",
    categories: ["data-analytics"],
    roles: ["da"],
    projects: ["smart-adviser"],
  },
  {
    id: "data-interpretation",
    name: "Data Interpretation",
    description:
      "Explaining what results mean and what they suggest doing next.",
    categories: ["data-analytics"],
    roles: ["da"],
    projects: [],
  },
  {
    id: "kpi-analysis",
    name: "KPI Analysis",
    description:
      "Defining and tracking the metrics that show whether goals are being met.",
    categories: ["data-analytics"],
    roles: ["da"],
    projects: [],
  },
  {
    id: "research-synthesis",
    name: "Research Synthesis",
    description:
      "Turning interviews and research notes into clear patterns and insights.",
    categories: ["data-analytics", "research-ux"],
    roles: ["da"],
    projects: ["smart-adviser", "mai-bin-karaoke"],
  },
  {
    id: "financial-modeling",
    name: "Financial Modeling",
    description:
      "Building spreadsheet models to project costs, revenue scenarios and feasibility.",
    categories: ["data-analytics", "business-product"],
    roles: ["da"],
    projects: [],
  },

  /* ---------------- 03 — Technical & Systems ---------------- */
  {
    id: "system-analysis",
    name: "System Analysis",
    description:
      "Studying how a system should work to meet user and business requirements.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: [],
  },
  {
    id: "database-concepts",
    name: "Database Concepts",
    description:
      "Understanding how data is structured, stored and related in a database.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: ["smartprocure", "sun-sola"], // owner, 2026-12-13 (SmartProcure documents / previous portfolio)
  },
  {
    id: "erd",
    name: "ERD",
    description:
      "Modelling entities and their relationships before a database is built.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: [],
  },
  {
    id: "api-concepts",
    name: "API Concepts",
    description:
      "Understanding how systems exchange data through requests and responses.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: ["sun-sola"],
  },
  {
    id: "data-flow",
    name: "Data Flow",
    description:
      "Mapping how information moves between users, processes and data stores.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: ["smartprocure"], // owner, 2026-12-13 (SmartProcure documents / previous portfolio)
  },
  {
    id: "system-workflow",
    name: "System Workflow",
    description:
      "Defining the steps and states a system goes through to complete a task.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: ["smartprocure"], // owner, 2026-12-13 (SmartProcure documents / previous portfolio)
  },
  {
    id: "sdlc",
    name: "SDLC",
    description:
      "Understanding the stages of building software, from requirements to release.",
    categories: ["technical-systems", "delivery-collab"],
    roles: ["sa"],
    projects: [],
  },
  {
    id: "testing",
    name: "Testing",
    description:
      "Checking that a product behaves as the requirements describe.",
    categories: ["technical-systems"],
    roles: ["sa"],
    projects: ["smartprocure", "sun-sola", "suan-thonburi-rom-park-safety"],
  },
  {
    id: "technical-documentation",
    name: "Technical Documentation",
    description:
      "Writing clear specifications and system notes that teams can build from.",
    categories: ["technical-systems", "delivery-collab"],
    roles: ["sa"],
    projects: [],
  },

  /* ---------------- 04 — Research & UX ---------------- */
  {
    id: "user-research",
    name: "User Research",
    description: "Learning about users' needs, behaviours and pain points.",
    categories: ["research-ux"],
    roles: ["ba", "product"],
    projects: ["cosaki", "smartprocure", "smart-adviser", "suan-thonburi-rom-park-safety", "mai-bin-karaoke"],
  },
  {
    id: "user-interviews",
    name: "User Interviews",
    description:
      "Talking directly with users to understand their experiences and problems.",
    categories: ["research-ux"],
    roles: [],
    projects: ["cosaki", "smart-adviser", "suan-thonburi-rom-park-safety", "mai-bin-karaoke"],
  },
  {
    id: "customer-journey-mapping",
    name: "Customer Journey Mapping",
    description:
      "Visualising each step a customer goes through, including pain points along the way.",
    categories: ["research-ux"],
    roles: ["product"],
    projects: ["suan-thonburi-rom-park-safety"],
  },
  {
    id: "problem-discovery",
    name: "Problem Discovery",
    description:
      "Validating which problem is worth solving before designing a solution.",
    categories: ["research-ux", "business-product"],
    roles: [],
    projects: ["cosaki"],
  },
  {
    id: "wireframing",
    name: "Wireframing",
    description: "Sketching page structure and layout before visual design.",
    categories: ["research-ux"],
    roles: ["product"],
    projects: [],
  },
  {
    id: "prototyping",
    name: "Prototyping",
    description:
      "Building clickable or rough versions of a product to explore and test ideas.",
    categories: ["research-ux"],
    roles: ["product"],
    projects: ["smartprocure", "paw-guardian", "suan-thonburi-rom-park-safety"],
  },

  /* ---------------- 05 — Delivery & Collaboration ---------------- */
  {
    id: "project-planning",
    name: "Project Planning",
    description: "Organising scope, tasks and timelines so a team can deliver.",
    categories: ["delivery-collab"],
    roles: ["product"],
    projects: ["smart-adviser"],
  },
  {
    id: "documentation",
    name: "Documentation",
    description:
      "Recording requirements, decisions and processes so others can follow them.",
    categories: ["delivery-collab"],
    roles: ["ba"],
    projects: ["smartprocure"],
  },
  {
    id: "agile",
    name: "Agile",
    description: "Working in short, iterative cycles with regular feedback.",
    categories: ["delivery-collab"],
    roles: [],
    projects: [],
  },
  {
    id: "team-collaboration",
    name: "Team Collaboration",
    description:
      "Working across business and development roles toward a shared goal.",
    categories: ["delivery-collab"],
    roles: [],
    projects: ["cosaki", "smartprocure", "smart-adviser", "hello-world-hippo", "sun-sola", "suan-thonburi-rom-park-safety"], // brief: "Coordination with the development team"; SmartProcure: owner 2026-12-13
  },
  {
    id: "communication",
    name: "Communication",
    description:
      "Explaining ideas and requirements clearly to different audiences.",
    categories: ["delivery-collab"],
    roles: ["ba"],
    projects: ["smartprocure", "smart-adviser", "suan-thonburi-rom-park-safety"], // owner, 2026-12-13 (SmartProcure documents / previous portfolio)
  },
  {
    id: "presentation",
    name: "Presentation",
    description: "Presenting ideas and findings in a clear, structured story.",
    categories: ["delivery-collab"],
    roles: [],
    projects: ["smart-adviser", "paw-guardian"],
  },

  /* ---------------- 06 — Tools & Technology ---------------- */
  {
    id: "figma",
    name: "Figma",
    description:
      "Design tool for wireframes, prototypes and interface layouts.",
    categories: ["tools-tech", "research-ux"],
    roles: [],
    projects: [],
  },
  {
    id: "draw-io",
    name: "Draw.io",
    description: "Diagramming tool for workflows, data flows and ERDs.",
    categories: ["tools-tech"],
    roles: [],
    projects: [],
  },
  {
    id: "excel",
    name: "Excel",
    description: "Spreadsheet tool for data analysis, calculations and models.",
    categories: ["tools-tech", "data-analytics"],
    roles: ["da"],
    projects: [],
  },
  {
    id: "power-bi",
    name: "Power BI",
    description:
      "Business intelligence tool for dashboards and data visualisation.",
    categories: ["tools-tech", "data-analytics"],
    roles: ["da"],
    projects: [],
  },
  {
    id: "sql",
    name: "SQL / MySQL",
    description:
      "Query language for retrieving and organising data in relational databases.",
    categories: ["tools-tech", "data-analytics"],
    roles: ["da"],
    projects: ["sun-sola"],
  },
  {
    id: "postman",
    name: "Postman",
    description: "Tool for sending and inspecting API requests.",
    categories: ["tools-tech", "technical-systems"],
    roles: [],
    projects: [],
  },
  {
    id: "javascript",
    name: "JavaScript",
    description: "Programming language of the web.",
    categories: ["tools-tech", "technical-systems"],
    roles: [],
    projects: ["smartprocure", "hello-world-hippo"], // owner, 2026-12-13 (SmartProcure documents / previous portfolio)
  },
  {
    id: "react",
    name: "React",
    description: "JavaScript library for building user interfaces.",
    categories: ["tools-tech", "technical-systems"],
    roles: [],
    projects: ["hello-world-hippo", "sun-sola"],
  },
];

import type { Role, Skill, SkillCategory } from "@/lib/types";
import { projects } from "./projects";

// Rebuilt 2026-12-14 from all visible projects (owner: "สำรวจโปรเจกต์ทั้งหมดแล้วก็ทำใหม่").
// - Every skill is backed by at least one project; `projects` = where the case study shows it was used.
// - Each skill is listed ONCE. `categories[0]` is where it renders; the rest show as tags.
// - `description` = what the skill is (one sentence), NOT a proficiency claim.
// DRAFT(owner-review): skill list, project links and descriptions were chosen by Claude from the case studies.
// Not listed because no project shows them: Excel, Power BI, Postman, Draw.io, Agile, SDLC.

/** Copy for the homepage Skills section (04). */
export const skillsSection = {
  label: "Skills / Toolkit",
  title: "Skills & Toolkit",
  intro: "Choose a role to filter the toolkit, then select a skill to see the projects where it was used.",
  allLabel: "All Skills",
  // DRAFT(owner-review)
  allBlurb: "Every skill here comes from a real project: business, finance, data, product and systems.",
  appliedLegend: "Number = projects that used it",
  /** Screen-reader suffix after the count on each skill. */
  countLabel: "projects",
  emptyPanel: "Select a skill to see what it means and where it was used.",
  noProjects: "Project examples coming soon",
};

// DRAFT(owner-review): blurbs.
export const roles: Role[] = [
  { id: "ba", label: "Business Analyst", short: "BA", blurb: "Understanding business needs and turning them into clear requirements, processes and recommendations." },
  { id: "fin", label: "Finance", short: "FN", blurb: "Costs, returns, pricing and risk: the numbers behind a business decision." },
  { id: "da", label: "Data Analyst", short: "DA", blurb: "Cleaning, analysing and visualising data to support decisions." },
  { id: "product", label: "Product", short: "PD", blurb: "Deciding what to build, for whom and why, from research to a tested prototype." },
  { id: "sa", label: "System Analyst", short: "SA", blurb: "Turning requirements into system models, data structures, rules and working apps." },
];

export const categories: SkillCategory[] = [
  { id: "business-product", index: "01", label: "Business & Finance" },
  { id: "data-analytics", index: "02", label: "Data & Analytics" },
  { id: "technical-systems", index: "03", label: "Technical & Systems" },
  { id: "research-ux", index: "04", label: "Research & UX" },
  { id: "delivery-collab", index: "05", label: "Delivery & Collaboration" },
  { id: "tools-tech", index: "06", label: "Tools & Technology" },
];

const visible = new Set<string>(projects.map((p) => p.slug));

const skillList: Skill[] = [
  /* ---------------- 01 — Business & Product ---------------- */
  { id: "requirement-definition", name: "Requirement Definition", description: "Turning user and business needs into clear, testable requirements.", categories: ["business-product","technical-systems"], roles: ["ba","product","sa"], projects: ["cosaki","smartprocure","tsb-go-plus","requisio","sitsum","unicost-thailand"] },
  { id: "process-mapping", name: "Process Mapping (BPMN)", description: "Drawing who does what, in which order, and where the rules and hand-offs are.", categories: ["business-product","technical-systems"], roles: ["ba","sa"], projects: ["requisio","getaway-leave-app","smartprocure","ujm-travel-booking","cosaki"] },
  { id: "problem-analysis", name: "Problem & Root-Cause Analysis", description: "Breaking a problem down to its real causes before choosing a solution.", categories: ["business-product"], roles: ["ba"], projects: ["tsb-go-plus","smart-adviser","https-trust-provenance","blockbuster-vs-netflix","suan-thonburi-rom-park-safety"] },
  { id: "business-model", name: "Business Model Design", description: "Working out how an idea creates value and earns money for each side.", categories: ["business-product"], roles: ["ba","product"], projects: ["cosaki","https-trust-provenance","noodle-plus","blockbuster-vs-netflix"] },
  { id: "product-strategy", name: "Product Strategy", description: "Choosing what to build, for whom and why, within real constraints.", categories: ["business-product"], roles: ["product"], projects: ["cosaki","smart-adviser","project-signal","unicost-thailand"] },
  { id: "digital-transformation", name: "Digital Transformation Strategy", description: "Studying how technology disrupts a business and what it should change.", categories: ["business-product"], roles: ["ba"], projects: ["thailand-post-transformation","blockbuster-vs-netflix","ai-agriculture-report"] },
  { id: "market-research", name: "Market Research & Sizing", description: "Sizing a market and checking real demand before committing.", categories: ["business-product","data-analytics"], roles: ["ba","product"], projects: ["noodle-plus","smart-adviser","cosaki","sit-sticker-line"] },
  { id: "pricing-sales", name: "Pricing & Sales", description: "Setting prices from costs and customers, then selling and tracking the results.", categories: ["business-product"], roles: ["ba","fin"], projects: ["brownie-business","noodle-plus","my-bubble-tea-journey"] },
  { id: "financial-modeling", name: "Financial Modeling", description: "Projecting revenue, costs and returns (NPV, IRR, WACC, break-even) to judge if an idea is worth it.", categories: ["business-product","data-analytics"], roles: ["fin","ba"], projects: ["noodle-plus","cosaki","https-trust-provenance"] },
  { id: "cost-roi", name: "Cost & ROI Analysis", description: "Comparing costs with what they bring back, in money or time saved.", categories: ["business-product","data-analytics"], roles: ["fin","ba"], projects: ["brownie-business","ai-agriculture-report","unicost-thailand","noodle-plus"] },
  { id: "budgeting", name: "Budgeting & Financial Records", description: "Planning and controlling a budget, buying from shops, and keeping receipts and records that pass a reimbursement check.", categories: ["business-product"], roles: ["fin"], projects: ["sit-festival-booth"] },
  { id: "fraud-risk", name: "Fraud & Risk Thinking", description: "Spotting patterns behind scams and designing checks that protect customers.", categories: ["business-product","data-analytics"], roles: ["fin"], projects: ["https-trust-provenance"] },
  /* ---------------- 02 — Data & Analytics ---------------- */
  { id: "data-analysis", name: "Data Analysis", description: "Exploring and summarising data to answer a business question.", categories: ["data-analytics"], roles: ["da","fin"], projects: ["starbucks-senior-app-adoption","cafe-sales-dashboard","rubber-data-ai-pipeline","new-year-road-accidents","smart-adviser"] },
  { id: "statistics", name: "Statistics & Modeling", description: "Hypothesis tests, regression and classification to check what the data really says.", categories: ["data-analytics"], roles: ["da","fin"], projects: ["starbucks-senior-app-adoption","new-year-road-accidents"] },
  { id: "data-cleaning", name: "Data Cleaning & Quality", description: "Fixing messy data and keeping track of where every figure comes from.", categories: ["data-analytics"], roles: ["da"], projects: ["rubber-data-ai-pipeline","unicost-thailand","tangmod"] },
  { id: "data-visualization", name: "Data Visualization & Dashboards", description: "Choosing charts and layouts so a reader gets the point at a glance.", categories: ["data-analytics"], roles: ["da"], projects: ["stem-graduates-dashboard","natural-sites-dashboard","cafe-sales-dashboard","rubber-data-ai-pipeline","new-year-road-accidents"] },
  { id: "kpi-analysis", name: "KPI Analysis", description: "Choosing the numbers that show whether a goal is met, and explaining them.", categories: ["data-analytics"], roles: ["da","ba"], projects: ["rubber-data-ai-pipeline","starbucks-senior-app-adoption","ai-agriculture-report","tham-fun-clinic-hr"] },
  { id: "research-synthesis", name: "Survey & Research Synthesis", description: "Turning surveys, interviews and cases into clear findings.", categories: ["data-analytics","research-ux"], roles: ["da","ba"], projects: ["smart-adviser","focus-room","https-trust-provenance","cosaki"] },
  /* ---------------- 03 — Technical & Systems ---------------- */
  { id: "system-analysis", name: "System Analysis", description: "Working out how a system should behave for each user and each rule.", categories: ["technical-systems"], roles: ["sa"], projects: ["tsb-go-plus","smartprocure","requisio","getaway-leave-app"] },
  { id: "dfd", name: "DFD & System Models", description: "Context diagrams, DFDs and screen flows that show how data and users move through a system.", categories: ["technical-systems"], roles: ["sa"], projects: ["tsb-go-plus","smartprocure"] },
  { id: "database-design", name: "Database Design (ERD)", description: "Designing tables, keys and relationships, with a data dictionary.", categories: ["technical-systems"], roles: ["sa","da"], projects: ["tsb-go-plus","sitsum","getaway-leave-app","requisio","sun-sola"] },
  { id: "business-rules", name: "Business Rules & Logic", description: "Writing the rules a system must enforce, such as stock checks and approvals.", categories: ["technical-systems","business-product"], roles: ["sa","ba"], projects: ["requisio","getaway-leave-app","smartprocure"] },
  { id: "api-concepts", name: "API Concepts", description: "How a front end asks a back end or database for data.", categories: ["technical-systems"], roles: ["sa"], projects: ["sun-sola","cafe-sales-dashboard"] },
  { id: "ai-solutions", name: "AI & RAG Concepts", description: "Where AI fits a business problem, and how a knowledge base keeps its answers grounded.", categories: ["technical-systems","data-analytics"], roles: ["sa","da","product"], projects: ["tangmod","rubber-data-ai-pipeline","ai-agriculture-report","smart-adviser"] },
  { id: "testing", name: "Testing & QA", description: "Checking that a product does what the requirements say.", categories: ["technical-systems"], roles: ["sa"], projects: ["smartprocure","tangmod","sun-sola"] },
  { id: "documentation", name: "Documentation", description: "Writing requirements, decisions and system notes that others can build from.", categories: ["technical-systems","delivery-collab"], roles: ["ba","sa"], projects: ["smartprocure","tsb-go-plus","unicost-thailand"] },
  /* ---------------- 04 — Research & UX ---------------- */
  { id: "user-research", name: "User Interviews & Surveys", description: "Talking to and surveying users to learn their needs and pain points.", categories: ["research-ux"], roles: ["ba","product"], projects: ["cosaki","smart-adviser","suan-thonburi-rom-park-safety","focus-room"] },
  { id: "journey-mapping", name: "Customer Journey Mapping", description: "Mapping what a customer does, thinks and feels at each step.", categories: ["research-ux"], roles: ["product","ba"], projects: ["ujm-travel-booking","ujm-healthy-food-app","focus-room"] },
  { id: "design-thinking", name: "Design Thinking", description: "Moving from a real problem to ideas, then testing them with people.", categories: ["research-ux","business-product"], roles: ["product"], projects: ["suan-thonburi-rom-park-safety","paw-guardian","cosaki"] },
  { id: "wireframing", name: "Wireframing & UI Design", description: "Sketching screens and flows before anything is built.", categories: ["research-ux"], roles: ["product"], projects: ["tsb-go-plus","focus-room","sitsum","hello-world-hippo"] },
  { id: "prototyping", name: "Prototyping & User Testing", description: "Building rough versions and watching real users try them.", categories: ["research-ux"], roles: ["product"], projects: ["suan-thonburi-rom-park-safety","paw-guardian","focus-room","sit-sticker-line","smartprocure"] },
  { id: "game-design", name: "Game & Learning Design", description: "Designing rules, stories and feedback that keep people playing and learning.", categories: ["research-ux"], roles: ["product"], projects: ["project-signal","my-bubble-tea-journey","reborn-as-foi-thong","paw-guardian"] },
  /* ---------------- 05 — Delivery & Collaboration ---------------- */
  { id: "project-planning", name: "Project Planning", description: "Splitting scope into tasks and a timeline, and updating it as plans change.", categories: ["delivery-collab"], roles: ["product"], projects: ["sit-sticker-line","smart-adviser","cosaki","sit-festival-booth"] },
  { id: "team-leadership", name: "Team Leadership", description: "Leading a team toward a decision and keeping everyone moving.", categories: ["delivery-collab"], roles: ["ba","product"], projects: ["smart-adviser","cosaki","sit-sticker-line","sit-festival-booth"] },
  { id: "teamwork", name: "Cross-functional Teamwork", description: "Working with developers, designers, engineers and marketers toward one goal.", categories: ["delivery-collab"], roles: [], projects: ["smartprocure","hello-world-hippo","sun-sola","brownie-business","sit-camp-ta","sit-festival-booth"] },
  { id: "presentation", name: "Presentation & Pitching", description: "Telling a clear story to judges, customers and teams.", categories: ["delivery-collab"], roles: ["ba","product"], projects: ["cosaki","smart-adviser","https-trust-provenance","paw-guardian","brownie-business","skybus-bangkok-2100","pm25-air-guardian"] },
  { id: "teaching-mentoring", name: "Teaching & Mentoring", description: "Helping learners who are stuck, answering questions and improving the session from feedback.", categories: ["delivery-collab"], roles: [], projects: ["sit-camp-ta"] },
  { id: "report-writing", name: "Business Report Writing", description: "Writing structured reports that end in clear recommendations.", categories: ["delivery-collab","business-product"], roles: ["ba"], projects: ["thailand-post-transformation","blockbuster-vs-netflix","ai-agriculture-report","tsb-go-plus"] },
  /* ---------------- 06 — Tools & Technology ---------------- */
  { id: "sql", name: "SQL", description: "Querying and summarising data in relational databases.", categories: ["tools-tech","data-analytics"], roles: ["da","sa"], projects: ["cafe-sales-dashboard","sitsum","sun-sola","requisio","getaway-leave-app"] },
  { id: "looker-studio", name: "Looker Studio", description: "Google's dashboard tool, used here with Google Sheets data.", categories: ["tools-tech","data-analytics"], roles: ["da"], projects: ["stem-graduates-dashboard","natural-sites-dashboard"] },
  { id: "figma", name: "Figma", description: "Design tool for screens, flows and prototypes.", categories: ["tools-tech","research-ux"], roles: ["product"], projects: ["sitsum","hello-world-hippo"] },
  { id: "ai-assisted-build", name: "AI-assisted Development", description: "Writing the brief and requirements, then building working apps with AI writing the code.", categories: ["tools-tech"], roles: ["product","sa"], projects: ["smartprocure","requisio","getaway-leave-app","unicost-thailand","project-signal","my-bubble-tea-journey"] },
  { id: "postman", name: "Postman", description: "Sending requests to a back-end API to check each endpoint works before the front-end uses it.", categories: ["tools-tech","technical-systems"], roles: ["sa"], projects: ["sun-sola"] },
  { id: "react-nextjs", name: "React / Next.js", description: "Web front-end frameworks the projects were built with.", categories: ["tools-tech","technical-systems"], roles: [], projects: ["hello-world-hippo","sun-sola","tangmod","cafe-sales-dashboard","unicost-thailand","project-signal"] },
];

/** Links only to projects that are on the site (hidden ones drop out). */
export const skills: Skill[] = skillList.map((s) => ({ ...s, projects: s.projects.filter((slug) => visible.has(slug)) }));

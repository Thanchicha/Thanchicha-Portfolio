import type { Project, ProjectField, ProjectImage, ProjectSlug } from "@/lib/types";

// Source: docs/MASTER_PROMPT.md §6. Facts ONLY from the brief or the owner.
// Missing information is left undefined (UI shows a "coming soon" state) and marked TODO(owner).
// Array order = display order. Cosaki must stay first and the only tier-1 project.

// Cosaki final pitch deck (owner-supplied PDF, 33 slides; 27–33 are backup slides).
// Rendered to public/images/projects/cosaki/deck/NN.webp (1600×900).
const ujmTravelDeck: ProjectImage[] = [
  { src: "/images/projects/digital-art/deck/02.webp", width: 1600, height: 900, alt: "User journey map, part 1: awareness to action, ending with a failed card payment." },
  { src: "/images/projects/digital-art/deck/03.webp", width: 1600, height: 900, alt: "User journey map, part 2: paying with a TrueWallet virtual card, OTP and booking confirmed." },
];
const ujmMarketDeck: ProjectImage[] = [
  { src: "/images/projects/digital-art/deck/04.webp", width: 1600, height: 900, alt: "User journey map, part 1: craving pineapple, leaving the office and walking to the market." },
  { src: "/images/projects/digital-art/deck/05.webp", width: 1600, height: 900, alt: "User journey map, part 2: buying at the stall, walking back and sharing with colleagues." },
];
const netflixDeck: ProjectImage[] = Array.from({ length: 14 }, (_, i) => ({
  src: `/images/projects/netflix/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Blockbuster vs Netflix report, page ${i + 1}.`,
}));
const vanguardDeck: ProjectImage[] = Array.from({ length: 15 }, (_, i) => ({
  src: `/images/projects/vanguard/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `2026 tech trends report, page ${i + 1}.`,
}));
const harvestDeck: ProjectImage[] = Array.from({ length: 6 }, (_, i) => ({
  src: `/images/projects/cognitive-harvest/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `AI in agriculture report, page ${i + 1}.`,
}));
const thaiPostDeck: ProjectImage[] = Array.from({ length: 3 }, (_, i) => ({
  src: `/images/projects/thailand-post/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Thailand Post case study, page ${i + 1}.`,
}));

const tsbDeckTitles = [
  "Introduction and problems from user reviews",
  "Objectives, scope and benefits",
  "Fishbone diagram of root causes",
  "Functional requirements",
  "Context diagram and function decomposition",
  "Level-0 data flow diagram and ER diagram",
  "Database design: buses and routes",
  "Database design: satisfaction and complaints",
  "Dialogue chart and input/output design"
];
const tsbDeck: ProjectImage[] = tsbDeckTitles.map((t, i) => ({
  src: `/images/projects/tsb-go-plus/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Report page: ${t}.`,
}));

const cosakiDeckTitles = [
  "Cover: Cosaki — The End-to-End Cosplay Rental Platform",
  "Cosplayers at Japan Expo 2025",
  "Cosplayers: costumes are expensive and worn once, so renting beats buying",
  "Cosplayers: Facebook rental groups are hard to search and slow",
  "Rental shops: queues kept on paper or in Excel lead to double bookings and missed queues",
  "Cosplayers: a missed queue means no costume on event day, losing money and morale",
  "Rental shops: costumes come back damaged or late, losing income and peace of mind",
  "Real complaints from Facebook rental groups (names hidden)",
  "Listening to real customers at Verzo Event and Kokoro Event",
  "Cosaki — Phase 1: solving the rental market's problems",
  "Cosplay Rental Platform: secure ecosystem, advanced rental and SaaS, smart search and matching, end-to-end platform",
  "Renting a costume: browse, search, book a date, no missed queues (app screens)",
  "Running a rental shop: add items, take bookings, manage queues, get paid (app screens)",
  "Cosplay Thailand market: events and attendance",
  "Market opportunity: TAM, SAM and SOM",
  "Business model (B2B2C): commission and escrow fee, premium visibility",
  "Go-to-market strategy: product-led growth, viral event content, KOL partnerships",
  "Competition map: generic vs cosplay-focused, marketplace vs own inventory",
  "Team",
  "Partner rental shops",
  "Field research: interviews with cosplayers at events",
  "Financials: 5-year forecast",
  "Product status: done and in progress",
  "Use of funds",
  "Next 12 months",
  "Try Cosaki: QR code",
  "Backup slides",
  "Backup: unit economics",
  "Backup: financial assumptions",
  "Backup: financials table",
  "Backup: key risks and mitigations",
  "Backup: legal, escrow and compliance",
  "Backup: use of funds in detail",
];

// Owner-supplied class presentation (2026-12-13), rendered from the PDF. Cover: names + student IDs covered.
const suanThonburiDeckTitles = [
  "Cover: Group 8 · Design Thinking · SDG 11: Sustainable Cities and Communities",
  "Video (2:00): what park users go through",
  "What problems did the user face?",
  "Problem statements: theft and unsafe, poorly lit paths at night",
  "The Design Thinking process: Empathize, Define, Ideate, Prototype, Test",
  "How might we solve this?",
  "Three prototype solutions",
  "Suan Thon Guard website: features and benefits",
  "Suan Thon Guard website: technology",
  "Guardian Robot: features and benefits",
  "Guardian Robot: technology",
  "Emergency Alarm Box: features, benefits, challenges and uses",
  "Emergency Alarm Box: technology",
  "Emergency Alarm Box: 3D model",
  "3D model and the security-guard app",
  "Security-guard app screens",
  "Security-guard app: incident report and history",
  "Hypotheses",
  "Test results: Alarm Box 4.53/5, Guardian Robot 4.00/5, website 3.63/5",
  "Analysis overview",
  "Analysis by dimension (1)",
  "Analysis by dimension (2)",
  "Summary",
  "Thank you"
];

const suanThonburiDeck: ProjectImage[] = suanThonburiDeckTitles.map((title, i) => ({
  src: `/images/projects/suan-thonburi-rom-park-safety/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${suanThonburiDeckTitles.length}: ${title}`,
  caption: title,
  // Owner: the team video plays in place of slide 2 (720p, 13 MB, loads only on play).
  ...(i === 1 && { video: "/videos/suan-thonburi-user-video.mp4" }),
}));

// Owner-supplied class presentation (2026-12-13). Slides 1 (names + student IDs), 14 (full names),
// 15 (photo collage with shipping labels) and 16 (thank you) are left out; these are slides 2–13.
const brownieDeckTitles = [
  "Timeline: choose a product, cost it, take orders, find backup funds, deliver",
  "The product: brownies",
  "Price, cost and profit per piece",
  "Value: an affordable chocolate-almond treat",
  "Customers: anyone who likes sweets",
  "Strategy 1: test demand with social-media pre-orders",
  "Strategy 2–3: post when people are online, and sell face to face",
  "Strategy 4: a low price that feels easy to pay",
  "Strategy 5: ask buyers to tell their friends",
  "Orders, 29 Aug – 11 Sep: 118 boxes in 12 days",
  "Sales 14,160 baht · cost 7,080 · profit 7,080",
  "Total income, including the busking show",
];

const brownieDeck: ProjectImage[] = brownieDeckTitles.map((title, i) => ({
  src: `/images/projects/brownie-business/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${brownieDeckTitles.length}: ${title}`,
  caption: title,
}));

// Owner-supplied class presentation (2026-12-13). Only slides 1, 4, 6, 7, 8 are used: slide 2 lists
// names + student IDs, 3 is a stock photo of strangers, 5 is a persona with an AI-generated face, 9 is "thank you".
const maiBinDeckTitles = [
  "Business idea",
  "Product: a karaoke booth and its booking app",
  "Data collection: interviews with 12 KMUTT students",
  "Insight",
  "Business Model Canvas",
];

const maiBinDeck: ProjectImage[] = maiBinDeckTitles.map((title, i) => ({
  src: `/images/projects/mai-bin-karaoke/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${maiBinDeckTitles.length}: ${title}`,
  caption: title,
}));

// Owner-supplied individual assignment (2026-12-13). Slides 1–9; the student ID on slide 1 is
// covered, slide 10 ("thank you") is left out.
const opportunityDeckTitles = [
  "Opportunity List · DSI204 Introduction to Business",
  "News 1 (Thailand): floods in Phrae",
  "Flood opportunities 1–4",
  "Flood opportunities 5–8",
  "Flood opportunities 9–10",
  "News 2 (international): more clear-air turbulence",
  "Turbulence opportunities 1–4",
  "Turbulence opportunities 5–8",
  "Turbulence opportunities 9–10",
];

const opportunityDeck: ProjectImage[] = opportunityDeckTitles.map((title, i) => ({
  src: `/images/projects/opportunity-list/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${opportunityDeckTitles.length}: ${title}`,
  caption: title,
}));

// Humanica slides 1, 3–6, 8, 10, 12, 14, 16, 18, 19, 21–23, 25–27 of 29. Left out: 2 (photo of a company
// executive), section dividers, 15 + 28 (employees' faces), 29 (team names, student IDs, photos).
const humanicaDeckTitles = [
  "Personnel Management project: Humanica",
  "Why we did this study",
  "Objectives",
  "Scope",
  "Findings and analysis: four parts",
  "Attraction",
  "Retention and development",
  "Compensation and benefits",
  "Human Space",
  "Summary, recommendations and lessons",
  "Strengths of the HR strategy",
  "Challenges",
  "Recommendation 1: hybrid work after probation",
  "Recommendation 2: a clear growth path after year one",
  "Recommendation 3: link online learning to reviews",
  "Lesson 1: attitude over grades",
  "Lesson 2: work from home does not suit every company",
  "Lesson 3: experience is real development",
];

const humanicaDeck: ProjectImage[] = humanicaDeckTitles.map((title, i) => ({
  src: `/images/projects/humanica/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${humanicaDeckTitles.length}: ${title}`,
  caption: title,
}));

// Tham Fun Clinic: assignment pages (A4 portrait). Left out: the 5 job posters and the benefits poster
// (stock photos of people, made-up phone/e-mail) and the workforce-analysis video link.
const thamFunDeckTitles = [
  "Talent management step 1: sourcing",
  "Step 2: screening",
  "Step 3: selection",
  "Step 4: deployment",
  "Step 5: development",
  "Step 6: retention",
  "Ongoing evaluation: tools",
  "Ongoing evaluation: criteria and use",
  "HR development plan",
  "OKRs for the clinic",
  "KPI levels: dentists",
  "KPI levels: dental assistants",
];

const thamFunDeck: ProjectImage[] = thamFunDeckTitles.map((title, i) => ({
  src: `/images/projects/tham-fun-clinic/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Page ${i + 1} of ${thamFunDeckTitles.length}: ${title}`,
  caption: title,
}));

// Owner-supplied PDFs (2026-12-14). Slides with names, student IDs or faces (team, strangers, staff, stock/AI people) are left out.
const smartAdviserDeckTitles = [
  "Smart Adviser for Makro Pro",
  "Makro's problem",
  "Customer problem",
  "Solution: Smart Adviser",
  "Reduce food waste with expiry alerts",
  "AI-recommended menus",
  "Personalized promotions",
  "Technology",
  "Roadmap",
  "Market size",
  "Projected revenue impact",
  "Impact"
];

const smartAdviserDeck: ProjectImage[] = smartAdviserDeckTitles.map((title, i) => ({
  src: `/images/projects/smart-adviser/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${smartAdviserDeckTitles.length}: ${title}`,
  caption: title,
}));

const sunSolaDeckTitles = [
  "SUN SOLA",
  "Background",
  "SDGs 7 and 8",
  "Objectives",
  "Solution framework",
  "Hi-fi wireframe and design system",
  "Database design"
];

const sunSolaDeck: ProjectImage[] = sunSolaDeckTitles.map((title, i) => ({
  src: `/images/projects/sun-sola/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${sunSolaDeckTitles.length}: ${title}`,
  caption: title,
}));

const sitsumDeckTitles = [
  "Project progress",
  "Introduction",
  "Objectives",
  "Scope",
  "ER diagram",
  "Data dictionary: payments",
  "Data dictionary: order detail",
  "Data dictionary: posted sheets",
  "Data dictionary: history",
  "Figma: login",
  "Figma: home",
  "Figma: notifications",
  "Figma: history",
  "Figma: sale",
  "Figma: dashboard",
  "Figma: review",
  "Figma: account"
];

const sitsumDeck: ProjectImage[] = sitsumDeckTitles.map((title, i) => ({
  src: `/images/projects/sitsum/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${sitsumDeckTitles.length}: ${title}`,
  caption: title,
}));

const inthaninDeckTitles = [
  "Inthanin",
  "Have you tried Inthanin?",
  "What is Inthanin?",
  "Inthanin's core business?",
  "Bangchak's core business",
  "Target customers",
  "What do they want?",
  "Promotions and value",
  "What value does Inthanin deliver?",
  "The value delivered",
  "Channels",
  "Social media and stores",
  "Objective: insight",
  "Insight",
  "More context from staff",
  "Recommendations"
];

const inthaninDeck: ProjectImage[] = inthaninDeckTitles.map((title, i) => ({
  src: `/images/projects/inthanin/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${inthaninDeckTitles.length}: ${title}`,
  caption: title,
}));

const songWatDeckTitles = [
  "Mission 1: field reconnaissance",
  "Area surveyed",
  "Talad Noi Museum",
  "Around Talad Noi: navigation",
  "Around Talad Noi: signs",
  "Joss house: information access",
  "Song Wat Road",
  "Interview questions",
  "Basic questions",
  "Extra questions",
  "Mission 3: analysis and recommendations",
  "Recommendations"
];

const songWatDeck: ProjectImage[] = songWatDeckTitles.map((title, i) => ({
  src: `/images/projects/song-wat/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${songWatDeckTitles.length}: ${title}`,
  caption: title,
}));

const foiThongDeckTitles = [
  "Wanthong: Khun Chang's petition",
  "Welcome to the rebirth office",
  "The first question, with choices",
  "“I want to be reborn as…”",
  "Foi Thong's profile (you)",
  "Story title: Reborn as Foi Thong",
  "Wanthong's house",
  "A dialogue scene",
  "Bad ending",
  "A choice scene",
  "Normal ending",
  "Happy ending"
];

const foiThongDeck: ProjectImage[] = foiThongDeckTitles.map((title, i) => ({
  src: `/images/projects/foi-thong/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${foiThongDeckTitles.length}: ${title}`,
  caption: title,
}));

const englishDeckTitles = [
  "Topic and outline",
  "Time management",
  "Finding information with AI",
  "Using the internet for group presentations",
  "Conclusion"
];

const englishDeck: ProjectImage[] = englishDeckTitles.map((title, i) => ({
  src: `/images/projects/english-presentation/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${englishDeckTitles.length}: ${title}`,
  caption: title,
}));

// Owner-supplied PDFs (2026-12-14, second batch). Team, member and chat-screenshot slides left out.
const stickerLineDeckTitles = [
  "Project objective",
  "Scope of project",
  "First sticker designs",
  "Gantt chart, weeks 1–7",
  "Edited designs",
  "New design",
  "Usability test: framework and objectives",
  "Who we tested with",
  "Key results by scenario",
  "Sticker by sticker",
  "Market validation",
  "Final deliverables",
  "Team development model",
  "What could be improved",
  "Lessons learned"
];

const stickerLineDeck: ProjectImage[] = stickerLineDeckTitles.map((title, i) => ({
  src: `/images/projects/sticker-line/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${stickerLineDeckTitles.length}: ${title}`,
  caption: title,
}));

const focusRoomDeckTitles = [
  "Project objectives",
  "Target segments",
  "Research objectives",
  "Methods",
  "User journey",
  "Key insights: choosing a seat",
  "Key insights: how the seat affects learning",
  "Problem statement",
  "Solution: Focus Room",
  "Web app features",
  "User flow: AI chatbot",
  "Site map",
  "Low-fidelity wireframe",
  "Medium-fidelity wireframe",
  "UI: remind a noisy classmate",
  "UI: AI quiz from class files",
  "UI: anonymous feedback",
  "Design system: typography",
  "Design system: colours",
  "Test result: open a class file",
  "Test result: generate a quiz",
  "Test result: remind a noisy classmate"
];

const focusRoomDeck: ProjectImage[] = focusRoomDeckTitles.map((title, i) => ({
  src: `/images/projects/focus-room/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${focusRoomDeckTitles.length}: ${title}`,
  caption: title,
}));

// Owner-supplied PDFs (2026-12-14, third batch). Team/member slides, the Canva link and slides with stock/AI faces left out.
const roadAccDeckTitles = [
  "The problem",
  "Objectives",
  "Hypotheses",
  "Methodology",
  "Variables",
  "Descriptive analysis",
  "Data visualisation: 2023",
  "Data visualisation: 2024",
  "Inferential statistics",
  "Hypothesis testing: t-test",
  "Test: accidents",
  "Test: injuries",
  "Test: deaths",
  "Regression: objective",
  "Regression trend: accidents",
  "Regression: five-year overview",
  "Correlation",
  "Fatality rate trend",
  "Conclusion"
];

const roadAccDeck: ProjectImage[] = roadAccDeckTitles.map((title, i) => ({
  src: `/images/projects/road-accidents/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${roadAccDeckTitles.length}: ${title}`,
  caption: title,
}));

const httpsDeckTitles = [
  "฿17,935 million lost to online investment scams",
  "How a scam builds up",
  "Pattern analysis of 191 cases",
  "What we can do",
  "Trust Provenance",
  "Fraud transaction flow",
  "A real-time brake before the next transfer",
  "Reporting to the central fraud registry",
  "System overview",
  "Can it be built?",
  "Who we sell to",
  "Business model: B2B subscription",
  "What a bank gets back",
  "Cumulative cost vs revenue",
  "Rollout roadmap",
  "Closing line",
  "Competitors",
  "What exists today",
  "Cost breakdown",
  "Break-even",
  "How it works",
  "Model test results"
];

const httpsDeck: ProjectImage[] = httpsDeckTitles.map((title, i) => ({
  src: `/images/projects/https-trust/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${httpsDeckTitles.length}: ${title}`,
  caption: title,
}));

const starbucksDeckTitles = [
  "Goal 1: a digital-first strategy",
  "Mobile Order & Pay journey",
  "Problem statement",
  "Balanced scorecard",
  "Exploratory data analysis",
  "Finding: the app sells the most",
  "Channel comparison",
  "From data to recommendations",
  "Solution idea: Senior Mode",
  "Goal 2: process improvement and BI",
  "The problem: customers 55+ rarely use the app",
  "Proposed system: people and technology",
  "New service step: use the 3-minute wait",
  "To-be customer journey",
  "Staff training: helping customers sign up",
  "Data preparation",
  "Hypothesis tests",
  "Association rules",
  "Classification model",
  "Regression",
  "Monte Carlo simulation",
  "Simulated app share for 55+",
  "NPV over 3 years",
  "KPIs to track",
  "12-month pilot",
  "Summary"
];

const starbucksDeck: ProjectImage[] = starbucksDeckTitles.map((title, i) => ({
  src: `/images/projects/starbucks/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${starbucksDeckTitles.length}: ${title}`,
  caption: title,
}));

const noodleDeckTitles = [
  "Noodle+",
  "The Noodle+ machine",
  "Company",
  "What we do",
  "Why Noodle+",
  "Target customers",
  "Business environment",
  "Competitors",
  "The price gap",
  "Market opportunity",
  "Cost per bowl",
  "Price and profit per bowl",
  "Premium set: price and profit",
  "Capacity and sales per machine",
  "5-year growth",
  "Start-up investment",
  "Projected profit and loss",
  "Cost of capital (WACC)",
  "Valuation and decision",
  "Break-even per machine",
  "Sensitivity",
  "Base, best and worst cases",
  "Risks and responses",
  "Summary"
];

const noodleDeck: ProjectImage[] = noodleDeckTitles.map((title, i) => ({
  src: `/images/projects/noodle-plus/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${noodleDeckTitles.length}: ${title}`,
  caption: title,
}));

const pm25DeckTitles = [
  "PM2.5 health impacts in Mueang Chiang Mai",
  "The evidence",
  "Problem tree",
  "SDG alignment",
  "Solution: Air Guardian Network",
  "How it works",
  "Part A: air purification",
  "Part B: monitoring and source detection",
  "Part C: alerts and education",
  "SWOT analysis",
  "Comments and recommendations",
  "Conclusion"
];

const pm25Deck: ProjectImage[] = pm25DeckTitles.map((title, i) => ({
  src: `/images/projects/pm25/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${pm25DeckTitles.length}: ${title}`,
  caption: title,
}));

const skybusDeckTitles = [
  "Transportation for Bangkok in 2100",
  "In 2100, you are 95",
  "The canal was the road",
  "New problem, new transport",
  "Superstar city, traffic city",
  "Experts are worried",
  "The big flood is not history",
  "Nong Chok: where water hits first",
  "The future is already here",
  "Who can still travel?",
  "Bangkok in 2100: the divided city",
  "Why a divided city?",
  "Low-income residents",
  "Introducing SKYBUS",
  "System structure",
  "Level 1: community boat pier",
  "Level 2: SKYBUS station",
  "Level 3: skywalk",
  "Feasibility study",
  "Station locations",
  "Cost estimate and pilot",
  "Stakeholders and social impact",
  "Opportunities and challenges",
  "A fair and safe system",
  "Conclusion"
];

const skybusDeck: ProjectImage[] = skybusDeckTitles.map((title, i) => ({
  src: `/images/projects/skybus/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${skybusDeckTitles.length}: ${title}`,
  caption: title,
}));

const cosakiDeck: ProjectImage[] = cosakiDeckTitles.map((title, i) => ({
  src: `/images/projects/cosaki/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${cosakiDeckTitles.length}: ${title}`,
  caption: title,
}));

const projectList: Project[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "cosaki",
    title: "Cosaki",
    where: "SIT Innoventure 2026 · KMUTT",
    kind: "Startup",
    categories: ["Startup", "Product Strategy", "Business Development"],
    role: "Co-Founder, Business Lead & Main Pitcher",
    event: "SIT Innoventure",
    achievement: "Top 5 out of 18 teams",
    period: "May 2026 – present", // owner's previous portfolio (2026-12-13)
    date: "2026-05",
    summary:
      "A cosplay costume rental platform concept focused on improving booking reliability, reducing transaction uncertainty, and creating a more trustworthy rental experience.",
    tags: [
      "Problem Discovery",
      "User Interviews",
      "Business Model",
      "Requirements",
      "Workflow Design",
      "Pitching",
    ],
    tier: 1,
    // Event photos supplied by the owner (SIT Innoventure 2026).
    // TODO(owner): more visuals (workflows, wireframes, pitch slides).
    thumbnail: {
      src: "/images/projects/cosaki/pitch-slide.webp",
      alt: "Two Cosaki team members pitching on stage at SIT Innoventure 2026, in front of a slide titled Cosplay Rental Platform.",
      position: "50% 62%",
    },
    // Owner-supplied intro video (2026-12-13): 2:44, 960×540, 18 MB. Self-hosted, loads only on play.
    video: {
      src: "/videos/cosaki-intro.mp4",
      poster: "/images/projects/cosaki/deck/01.webp",
      label: "Cosaki introduction video",
      context: "Video · 2:44",
      note: "A short video introducing Cosaki and its solution.",
    },
    deck: {
      context: "Final pitch · SIT Innoventure 2026",
      slides: cosakiDeck,
      // Owner: open on the "renting a costume" app-screens slide.
      startSlide: 12,
    },
    // Owner-supplied photos (2026-12-13). Captions never say who is who.
    photoSets: [
      {
        id: "field-research",
        title: "Field research",
        context: "Customer interviews",
        note: "Interviewing cosplayers at cosplay events.",
        images: [
          {
            src: "/images/projects/cosaki/research/10.webp",
            width: 1400,
            height: 1050,
            alt: "A group of four cosplayers at a cosplay event, one holding a Cosaki flyer.",
          },
          {
            src: "/images/projects/cosaki/research/08.webp",
            width: 1400,
            height: 1050,
            alt: "A cosplayer holding a Cosaki flyer next to another cosplayer in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/01.webp",
            width: 1400,
            height: 1050,
            alt: "Cosplayers resting on the mall floor during the event, one reading a Cosaki flyer.",
          },
          {
            src: "/images/projects/cosaki/research/05.webp",
            width: 1400,
            height: 1050,
            alt: "Three cosplayers posing together inside MCC Hall.",
          },
          {
            src: "/images/projects/cosaki/research/02.webp",
            width: 1400,
            height: 1050,
            alt: "Two cosplayers posing at a railing in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/03.webp",
            width: 1400,
            height: 1050,
            alt: "Two cosplayers taking photos at a photo booth in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/04.webp",
            width: 1400,
            height: 1050,
            alt: "Two cosplayers posing in front of a glass wall.",
          },
          {
            src: "/images/projects/cosaki/research/06.webp",
            width: 1400,
            height: 1050,
            alt: "Two cosplayers sitting on a bench in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/07.webp",
            width: 1400,
            height: 1050,
            alt: "Two cosplayers posing at a railing overlooking the mall.",
          },
          {
            src: "/images/projects/cosaki/research/09.webp",
            width: 1400,
            height: 1050,
            alt: "Four cosplayers posing together in a corridor.",
          },
        ],
      },
      {
        // Owner-supplied 2026-12-13: Cosaki poster + two brochure spreads.
        id: "print",
        title: "Poster & brochures",
        context: "Marketing material",
        note: "The pitch poster, plus brochures for cosplayers and for rental shops.",
        layout: "print",
        afterDeck: true,
        images: [
          {
            src: "/images/projects/cosaki/print/poster.webp",
            alt: "Cosaki pitch poster: problem, solution, MVP features, business model, market, traction, team and tech stack.",
            width: 1333,
            height: 2000,
          },
          {
            src: "/images/projects/cosaki/print/brochure-renters.webp",
            alt: "Brochure for cosplayers: four main features and a 50% pre-registration coupon.",
            width: 1491,
            height: 1055,
          },
          {
            src: "/images/projects/cosaki/print/brochure-shops.webp",
            alt: "Brochure for rental shops: six shop features, partner benefits and contact channels.",
            width: 1491,
            height: 1055,
          },
        ],
      },
      {
        id: "event",
        title: "Event photos",
        context: "SIT Innoventure 2026",
        afterDeck: true,
        images: [
          {
            src: "/images/projects/cosaki/booth.webp",
            width: 1108,
            height: 1477,
            alt: "The Cosaki booth: a project poster, flyers, a laptop and tablet showing the app design, and a purple cosplay costume on a hanger.",
            caption: "The Cosaki booth at SIT Innoventure 2026.",
            tall: true,
          },
          {
            src: "/images/projects/cosaki/pitch-stage.webp",
            width: 1567,
            height: 1045,
            alt: "Two Cosaki team members presenting on stage with microphones, KMUTT and SIT logos beside them.",
            caption: "Pitching Cosaki on stage.",
          },
          {
            src: "/images/projects/cosaki/booth-visitors.webp",
            width: 1567,
            height: 1045,
            alt: "A Cosaki team member talking with visitors from other teams at the booth.",
            caption: "Talking with visitors at the booth.",
          },
        ],
      },
    ],
    stats: [
      { value: "25", label: "Cosplayer interviews" },
      { value: "7", label: "Rental-shop partners" },
      { value: "470+", label: "Costume items represented" },
      { value: "Top 5", label: "of 18 teams · SIT Innoventure" },
    ],
    statusNote:
      "Startup concept explored through problem discovery and product exploration — not a live platform.",
    // Kept short on purpose (owner 2026-12-13: "อ่านง่าย ไม่ต้องลึก"): what the problem was, what was done,
    // what came out of it. Full detail lives in the pitch deck section. Facts: brief + final pitch deck.
    caseStudy: [
      {
        id: "context",
        title: "Overview",
        body: "A cosplay costume rental platform concept that makes bookings reliable and renting safer for both cosplayers and rental shops.",
      },
      {
        id: "problem",
        title: "Problem",
        groups: [
          {
            label: "Cosplayers",
            items: [
              "Costumes are expensive and often worn once, so renting makes more sense than buying.",
              "Rentals are scattered across Facebook groups, so the right costume is hard to find.",
              "A lost booking means no costume on event day.",
            ],
          },
          {
            label: "Rental shops",
            items: [
              "Bookings kept on paper or in Excel lead to double bookings and missed queues.",
              "Costumes come back damaged, or not at all.",
            ],
          },
        ],
      },
      {
        id: "research",
        title: "Research & insight",
        body: "We interviewed 25 cosplayers at two cosplay events and reviewed real complaints in Facebook rental groups. The first idea was to help people find costumes; the research showed the bigger problem was trust: reliable bookings and fewer disputes.",
      },
      {
        id: "solution",
        title: "Solution",
        body: "One platform for both sides: renters find and book costumes, shops manage their bookings.",
        items: [
          "Search by character and size",
          "Booking calendar, so no queue gets lost",
          "Identity checks (KYC) and deposit escrow",
          "Standard penalty rules for damage disputes",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Main pitcher: pitched Cosaki in every startup class, then on stage at SIT Innoventure",
          "Business research",
          "User interviews",
          "Problem discovery",
          "Business model exploration",
          "Requirement definition",
          "Product direction",
          "Workflow design",
          "Coordination with the development team",
        ],
      },
      {
        id: "outcomes",
        title: "Outcome",
        items: [
          "Top 5 out of 18 teams at SIT Innoventure.",
          "An MVP with search, booking calendar, shop dashboard, reviews and chat. Payments and KYC were the next step.",
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "smartprocure",
    title: "SmartProcure",
    where: "Internship · Pakarang Supply × NIA Innovator Journey",
    kind: "Internship",
    categories: ["Internship", "Digital Product", "Business Process"],
    role: "Software Developer Intern", // official internship title
    organization: "Pakarang Supply",
    // Facts below from the owner's previous portfolio (owner-supplied, 2026-12-13).
    event: "NIA Innovator Journey",
    period: "June – August 2026",
    date: "2026-06",
    summary:
      "Helping hotels plan fresh-food procurement with less manual work and clearer demand visibility.",
    statusNote:
      "An internship MVP. It was not deployed in production, and its operational impact was not measured.",
    tags: [
      "Requirements",
      "Workflow Mapping",
      "Information Structure",
      "Prototyping",
      "Testing",
      "Documentation",
    ],
    tier: 2,
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "A three-month internship MVP for a B2B hospitality supply-chain startup. Built remotely with weekly mentor reviews, in a team of three: software development, mechanical engineering and marketing.",
      },
      {
        // Owner, 2026-12-13.
        id: "approach",
        title: "Before the internship",
        body: "In April – May 2026, completed Innovator Journey, a 5-day training on the STEAM4INNOVATOR framework by NIA (National Innovation Agency), to prepare for working with the business owner at Pakarang Supply.",
      },
      // Sections below: summarised from the owner's own internship documents (user flow, system flowchart,
      // calculation logic, user manual — owner confirmed 2026-12-13 she wrote all of them). The documents
      // themselves, screenshots, credentials, prices and MOQ figures stay private.
      {
        id: "problem",
        title: "Problem",
        groups: [
          {
            label: "Hotels",
            items: [
              "Chefs estimate ingredients from occupancy, meals and menus by hand, so they over-order to be safe and food gets wasted.",
              "Orders can fall below the supplier's minimum order quantity (MOQ).",
            ],
          },
          {
            label: "Pakarang Supply",
            items: [
              "Little visibility into upcoming orders, so fresh stock is hard to prepare.",
              "Orders from many hotels are added up by hand.",
            ],
          },
        ],
      },
      {
        id: "solution",
        title: "Solution",
        body: "A web app with two sides: hotels plan and order ingredients, and Pakarang Supply manages every order in one place.",
        items: [
          "Upload the hotel's occupancy report; guests' personal data is removed first.",
          "Gemini suggests menus from the supplier's catalogue; quantities come from fixed rules, and the user reviews everything.",
          "Leftover stock is deducted and the MOQ is checked before an order is sent.",
          "Combined demand from all hotels, exported to Excel for suppliers.",
        ],
      },
      {
        id: "how-it-works",
        title: "How it works",
        body: "Order amount = guests staying × share eating each meal × grams per person, plus a waste buffer, minus stock left in the fridge.",
        groups: [
          {
            label: "Hotel",
            items: [
              "Plan menus for each day and meal.",
              "Combine several days into one order.",
              "Deduct leftover stock, check the MOQ, confirm.",
            ],
          },
          {
            label: "Pakarang Supply",
            items: [
              "See total demand across hotels.",
              "Export the order list for suppliers.",
              "Update order status, prices, MOQ and stock.",
            ],
          },
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Gathered customer needs and requirements",
          "User flows for the hotel and supplier sides",
          "System flowchart, data structure and calculation logic",
          // Owner, 2026-12-13: she built the MVP herself with AI-assisted coding, no other developer.
          "Built, tested and deployed the MVP myself, with AI-assisted coding",
          "Aligned data formats with the engineering teammate; explained the logic for marketing",
          "User manual for both roles",
        ],
      },
      {
        id: "learnings",
        title: "What I learned",
        body: "My first project that brought my skills together. I learned to start from the decision the user makes, the data the system really needs, and where AI genuinely helps.",
      },
      {
        // Owner, 2026-12-13 (certificate photos).
        id: "outcomes",
        title: "Outcome",
        items: [
          "Completed the internship programme and received a certificate from NIA.",
        ],
      },
    ],
    // Cover = workshop photo from Innovator Journey (owner request 2026-12-13).
    thumbnail: {
      src: "/images/projects/smartprocure/cover.webp",
      alt: "A mentor giving feedback to a team at their table during the Innovator Journey training.",
      position: "50% 40%",
    },
    // Owner-supplied training photos (2026-12-13). Alt text describes the scene, never who is who.
    photoSets: [
      {
        id: "innovator-journey",
        title: "Innovator Journey",
        context: "5-day training · NIA",
        note: "Learning the STEAM4INNOVATOR framework before the internship.",
        images: [
          {
            src: "/images/projects/smartprocure/innovator-journey/04.webp",
            width: 1200,
            height: 800,
            alt: "A team working together at a table with laptops and tablets.",
            span: "feature",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/02.webp",
            width: 800,
            height: 1200,
            alt: "Mapping ideas on sticky notes during a workshop.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/06.webp",
            width: 800,
            height: 1200,
            alt: "Two participants presenting their idea to the room.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/11.webp",
            width: 1200,
            height: 800,
            alt: "Group photo of all participants and organizers on a staircase.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/01.webp",
            width: 1200,
            height: 800,
            alt: "Participants gathered around a board during a group activity.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/08.webp",
            width: 800,
            height: 1200,
            alt: "A participant sharing an idea with a microphone.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/03.webp",
            width: 1200,
            height: 800,
            alt: "A mentor giving feedback to a team at their table.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/10.webp",
            width: 800,
            height: 1200,
            alt: "A participant in front of the Innovator Journey backdrop.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/05.webp",
            width: 1200,
            height: 800,
            alt: "Three participants reviewing work on a laptop.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/09.webp",
            width: 1200,
            height: 800,
            alt: "Four participants holding small prizes from an activity.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/07.webp",
            width: 1200,
            height: 800,
            alt: "A participant speaking with a microphone during a session.",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/12.webp",
            width: 1200,
            height: 1200,
            alt: "Group photo from Innovator Camp, day 1.",
          },
        ],
      },
      {
        id: "certificate",
        title: "Certificate ceremony",
        context: "Programme completion · NIA",
        note: "Receiving the certificate at the end of the internship programme.",
        images: [
          {
            src: "/images/projects/smartprocure/certificate/01.webp",
            width: 1400,
            height: 933,
            alt: "A participant receiving a certificate on stage.",
          },
          {
            src: "/images/projects/smartprocure/certificate/02.webp",
            width: 1400,
            height: 933,
            alt: "Three participants holding certificates beside a presenter.",
          },
          {
            src: "/images/projects/smartprocure/certificate/03.webp",
            width: 1400,
            height: 933,
            alt: "Group photo of participants holding certificates in front of the Innovator Journey screen.",
          },
          {
            src: "/images/projects/smartprocure/certificate/04.webp",
            width: 1400,
            height: 933,
            alt: "Group photo of participants, mentors and organizers at the closing ceremony.",
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "smart-adviser",
    title: "Smart Adviser",
    where: "AXTRA MILE Hackathon 2025 · CP AXTRA",
    kind: "Hackathon",
    categories: ["Hackathon", "Digital Solution", "Business & Technology"],
    // Everything below except the Top 10 / 113 result: from the owner's previous portfolio
    // (owner-supplied, 2026-12-13; full text in docs/old-portfolio.md).
    role: "Team Lead · Business Analyst", // owner, 2026-12-13
    organization: "CP AXTRA (Makro & Lotus's)",
    event: "AXTRA MILE Hackathon 2025",
    achievement: "Top 10 out of 113 teams",
    period: "July – August 2025", // owner confirmed 2026-12-13
    date: "2025-07",
    summary: "An AI-powered concept for Makro Pro that helps customers waste less food and gives the store new ways to sell.",
    statusNote:
      "A competition concept. Its roadmap and impact figures were planning assumptions, not measured results.",
    tags: ["User Research", "Business Analysis", "Product Strategy", "Team Lead"],
    tier: 2,
    deck: {
      context: "AXTRA MILE Hackathon 2025 · CP AXTRA",
      slides: smartAdviserDeck,
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "A team of five at CP AXTRA's hackathon, exploring how AI could create new opportunities for Makro and Lotus's.",
      },
      {
        id: "research",
        title: "Research",
        body: "12 interviews, a survey of 44 Makro and Lotus's customers, desk research and field observation at Makro Bangna.",
      },
      {
        id: "problem",
        title: "Problem",
        items: [
          "93.2% of the customers surveyed had thrown food away because it expired, but only 11.3% made tracking expiry dates a priority.",
          "Near-expiry products become waste and lost sales for the store.",
          "Any idea had to fit the store's real operations, logistics, systems, costs and brand.",
        ],
      },
      {
        id: "solution",
        title: "Solution",
        body: "Smart Adviser, an extension of the Makro Pro app rather than a separate product.",
        items: [
          "Expiry tracking with reminders before food goes to waste.",
          "A usage log that links using food up to Makro Points.",
          "AI menu and storage ideas for items close to expiry.",
          "Personal promotions for products at risk of going unsold.",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Led a team of five and managed internal deadlines",
          "Framed the customer and business problem",
          "Ran surveys, interviews and field research, and turned findings into product opportunities",
          "Worked on the impact assumptions, implementation plan and roadmap",
          "Brought research, product and pitch together into one story",
        ],
      },
      {
        id: "learnings",
        title: "What I learned",
        body: "What customers want is not enough. A workable idea also has to fit business goals, store operations, the data available and the cost of building it.",
      },
      {
        id: "outcomes",
        title: "Outcome",
        items: ["Advanced from the Top 20 workshop stage to the Top 10 finalists, out of 113 teams."],
      },
    ],
    // Owner-supplied event photos (2026-12-13). Alt text describes the scene, never who is who.
    thumbnail: {
      src: "/images/projects/smart-adviser/03.webp",
      alt: "Four team members discussing ideas over large sheets of paper at the AXTRA MILE Hackathon 2025.",
      position: "50% 45%",
    },
    photoSets: [
      {
        id: "event",
        title: "Event photos",
        context: "AXTRA MILE Hackathon 2025 · CP AXTRA",
        note: "Workshop day with mentors from CP AXTRA.",
        images: [
          {
            src: "/images/projects/smart-adviser/03.webp",
            width: 1568,
            height: 1044,
            alt: "Four team members discussing ideas over large sheets of paper.",
            span: "feature",
          },
          {
            src: "/images/projects/smart-adviser/01.webp",
            width: 1568,
            height: 1044,
            alt: "A team member answering a mentor’s question with a microphone.",
            position: "50% 35%",
          },
          {
            src: "/images/projects/smart-adviser/02.webp",
            width: 1568,
            height: 1044,
            alt: "A team member sharing an idea with a mentor at the team table.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/smart-adviser/04.webp",
            width: 1568,
            height: 1044,
            alt: "The team posing with CP AXTRA, Makro and Lotus’s signs in front of the hackathon backdrop.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/smart-adviser/05.webp",
            width: 1568,
            height: 1044,
            alt: "Group photo of all participants and organizers in front of the AXTRA MILE 2025 stage.",
            position: "50% 60%",
          },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Other projects — from the owner's previous portfolio (owner-supplied, 2026-12-13;
     full text in docs/old-portfolio.md). Kept short on purpose. TODO(owner): images. */
  {
    slug: "paw-guardian",
    title: "Paw Guardian",
    where: "NTU Hackathon 2026",
    kind: "Hackathon",
    categories: ["Hackathon", "Interaction Design"],
    role: "Product & Interaction Designer", // owner, 2026-12-13
    event: "NTU Hackathon 2026",
    achievement: "Honorable Mention",
    period: "May 2026",
    date: "2026-05",
    summary:
      "A game concept that makes stroke-rehabilitation exercises feel purposeful, played with two physical controllers.",
    statusNote: "A two-day hackathon prototype, not a validated medical device or treatment.",
    tags: ["Product Concept", "Interaction Design", "Hardware Prototyping", "Pitching"],
    // Tier 2 (card with a picture) since the owner supplied event photos (2026-12-13).
    tier: 2,
    // Owner-supplied event photos. Alt text describes the scene, never who is who.
    thumbnail: {
      src: "/images/projects/paw-guardian/01.webp",
      alt: "Two team members presenting the Paw Guardian game on a laptop at NTU Hackathon 2026.",
      position: "50% 45%",
    },
    photoSets: [
      {
        id: "event",
        title: "Event photos",
        context: "NTU Hackathon 2026 · Innovating Functional Recovery",
        note: "Building, testing and presenting the prototype.",
        images: [
          {
            src: "/images/projects/paw-guardian/01.webp",
            width: 1567,
            height: 1045,
            alt: "Two team members presenting the game on a laptop, with the controller on the table.",
            span: "feature",
          },
          {
            src: "/images/projects/paw-guardian/02.webp",
            width: 1567,
            height: 1045,
            alt: "Testing a button controller connected to a laptop during the build.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/paw-guardian/03.webp",
            width: 1566,
            height: 1044,
            alt: "Two team members receiving the Honorable Mention award.",
            position: "50% 35%",
          },
          {
            src: "/images/projects/paw-guardian/04.webp",
            width: 1566,
            height: 1044,
            alt: "Four participants giving a thumbs-up after the event.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/paw-guardian/05.webp",
            width: 1566,
            height: 1044,
            alt: "Group photo of participants in front of the NTU Hackathon screen.",
            position: "50% 50%",
          },
        ],
      },
    ],
    caseStudy: [
      {
        id: "problem",
        title: "Problem",
        body: "Design a game that supports physical rehabilitation for a stroke patient. In a short online introduction he often spoke about his family, which we used as a starting insight rather than a confirmed need.",
      },
      {
        id: "solution",
        title: "Solution",
        body: "“Protect what you love again”: the player protects a black cat that stands for something meaningful to them.",
        items: [
          "A foam sword with sensors: arm movements attack monsters.",
          "A squeezable slime controller for grip exercise.",
          "Both controllers can switch hands to suit different movement needs.",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Developed the concept and story from the user insight",
          "Researched the rehabilitation context",
          "Designed and built the sword and slime controllers with sensors",
          "Helped with testing and hardware assembly",
          "Pitched the prototype to the judges",
        ],
      },
      {
        id: "outcomes",
        title: "Outcome",
        items: ["Honorable Mention, one of 20 awarded teams among 50."],
      },
    ],
  },
  {
    slug: "hello-world-hippo",
    title: "Hello World HIPPO",
    where: "Hello World HIPPO Hackathon 2025 · SIT, KMUTT",
    subtitle: "Classroom Booking",
    kind: "Hackathon",
    categories: ["Hackathon", "Web Redesign"],
    role: "Front-end Developer",
    organization: "School of Information Technology, KMUTT",
    event: "Hello World HIPPO Hackathon 2025",
    achievement: "1st Place (Best Website) + Popular Vote", // owner, 2026-12-13
    period: "January – February 2025",
    date: "2025-01",
    summary: "Redesigning KMUTT SIT's classroom booking website into a clearer, more modern booking experience.",
    tags: ["Front-end", "React", "Responsive UI", "Teamwork"],
    // Tier 2 (card with a picture) since the owner supplied event photos (2026-12-13).
    tier: 2,
    // Owner-supplied photos. Alt text describes the scene, never who is who.
    thumbnail: {
      src: "/images/projects/hello-world-hippo/01.webp",
      alt: "The team presenting their classroom booking redesign at Hello World HIPPO 2025.",
      position: "50% 35%",
    },
    photoSets: [
      {
        id: "event",
        title: "Event photos",
        context: "Hello World HIPPO 2025 · SIT, KMUTT",
        note: "From the bootcamp to the award announcement.",
        // Mosaic order packs into full rows: 4 columns (lg) and 2 columns (phones).
        images: [
          { src: "/images/projects/hello-world-hippo/01.webp", width: 1567, height: 1045, alt: "The team presenting their classroom booking redesign.", span: "feature", position: "50% 35%" },
          { src: "/images/projects/hello-world-hippo/02.webp", width: 828, height: 1105, alt: "The team on stage for the Popular Vote award (from a social media post).", span: "tall", position: "50% 60%" },
          { src: "/images/projects/hello-world-hippo/03.webp", width: 828, height: 1105, alt: "The team holding prizes for the Best Website award (from a social media post).", span: "tall", position: "50% 60%" },
          { src: "/images/projects/hello-world-hippo/04.webp", width: 1108, height: 1477, alt: "Coding a form page in React on a laptop during the project.", span: "tall", position: "50% 30%" },
          { src: "/images/projects/hello-world-hippo/05.webp", width: 1567, height: 1045, alt: "Group photo at the bootcamp’s Tailwind CSS session.", span: "wide", position: "50% 55%" },
          { src: "/images/projects/hello-world-hippo/06.webp", width: 1567, height: 1045, alt: "Two team members watching the presentations.", position: "40% 40%" },
          { src: "/images/projects/hello-world-hippo/07.webp", width: 1567, height: 1045, alt: "Three team members holding Hello World HIPPO 2025 prizes.", position: "50% 40%" },
          { src: "/images/projects/hello-world-hippo/08.webp", width: 1567, height: 1045, alt: "Team members standing in line during the award announcement.", position: "50% 35%" },
          { src: "/images/projects/hello-world-hippo/09.webp", width: 670, height: 447, alt: "Participants working on laptops in a computer lab." },
        ],
      },
    ],
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "After a one-month bootcamp, a cross-functional team of eight had seven days to redesign the school's classroom booking website.",
      },
      {
        id: "problem",
        title: "Problem",
        body: "The old site looked dated and its booking flow was hard to follow. The redesign had to keep sign-in, role-based access, room selection, scheduling and booking details.",
      },
      {
        id: "solution",
        title: "Solution",
        items: [
          "Sign-in with permissions based on each user's role.",
          "A booking flow: choose a room, date and time, then add details.",
          "Help & FAQ pages.",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Turned Figma designs into responsive pages and reusable UI",
          "Clarified implementation details with the designers",
          "Worked with a second front-end developer who handled app logic and back-end calls",
          "Worked through blockers with teammates and mentors",
        ],
      },
      {
        id: "learnings",
        title: "What I learned",
        body: "How front-end work fits inside a cross-functional team: turning designs into pages, talking through constraints with designers, and delivering on a short deadline.",
      },
      {
        id: "outcomes",
        title: "Outcome",
        items: ["1st Place (the Best Website award) and the Popular Vote Award."],
      },
    ],
  },
  {
    slug: "sun-sola",
    title: "SUN SOLA",
    where: "SIT Hackathon 2025 · KMUTT first-year capstone",
    subtitle: "Solar Marketplace",
    kind: "Hackathon", // owner, 2026-12-13 (was Academic)
    categories: ["Hackathon", "Web Platform"],
    role: "Front-end Developer",
    event: "SIT Hackathon 2025",
    period: "April 2025",
    date: "2025-04",
    summary:
      "A marketplace where people learn about solar energy and find, compare and review installation businesses.",
    tags: ["React", "Tailwind CSS", "REST API", "MySQL", "Postman"],
    // Owner-supplied link (2026-12-13).
    liveUrl: "https://sun-sola-marketplace.vercel.app/",
    // Owner-supplied screenshots of the final version (2026-12-13), cropped to one size (1600×881).
    screens: {
      context: "Final version · sun-sola-marketplace.vercel.app",
      note: "Shops, reviews and prices on these screens are sample data.",
      aspect: "1600 / 881",
      slides: [
          { src: "/images/projects/sun-sola/screens/01.webp", width: 1600, height: 881, alt: "SUN SOLA home page: a solar-panel banner with the tagline and a Go to shop button.", caption: "Home" },
          { src: "/images/projects/sun-sola/screens/02.webp", width: 1600, height: 881, alt: "Login window with email and password fields beside the SUN SOLA logo.", caption: "Login" },
          { src: "/images/projects/sun-sola/screens/03.webp", width: 1600, height: 881, alt: "All shops page with a grid of recommended solar shops, each with a rating.", caption: "All shops" },
          { src: "/images/projects/sun-sola/screens/04.webp", width: 1600, height: 881, alt: "Shop page with the shop logo, a 4.6 out of 5 rating, the latest review with photos, and a photo gallery.", caption: "Shop page" },
          { src: "/images/projects/sun-sola/screens/05.webp", width: 1600, height: 881, alt: "Shop details: an about paragraph, contact links and products with specs and prices.", caption: "Shop details & products" },
          { src: "/images/projects/sun-sola/screens/06.webp", width: 1600, height: 881, alt: "Reviews page with a star-rating breakdown, star filters and a review with photos.", caption: "Reviews" },
      ],
    },
    // Tier 2 (card with a picture) since the owner supplied event photos (2026-12-13).
    tier: 2,
    thumbnail: {
      src: "/images/projects/sun-sola/01.webp",
      alt: "Coding on a laptop during SIT Hackathon 2025.",
      position: "55% 35%",
    },
    photoSets: [
      {
        id: "event",
        title: "Event photos",
        context: "SIT Hackathon 2025 · KMUTT",
        note: "Building SUN SOLA during the hackathon.",
        // Owner (2026-12-15): the mosaic squashed these; "row" shows each photo whole.
        layout: "row",
        images: [
          { src: "/images/projects/sun-sola/01.webp", width: 1566, height: 1044, alt: "Coding on a laptop during SIT Hackathon 2025." },
          { src: "/images/projects/sun-sola/02.webp", width: 1108, height: 1477, alt: "Peace signs in front of a laptop running the back end, with the SUN SOLA shop page on the monitor." },
          { src: "/images/projects/sun-sola/03.webp", width: 960, height: 640, alt: "Working at a computer in the hackathon room." },
          { src: "/images/projects/sun-sola/04.webp", width: 960, height: 640, alt: "Two participants discussing work at a laptop." },
        ],
      },
    ],
    deck: {
      title: "Hackathon slides",
      context: "SIT Hackathon 2025",
      slides: sunSolaDeck,
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "A first-year capstone in a team of three: a four-day hackathon, then seven more days to improve it.",
      },
      {
        id: "problem",
        title: "Problem",
        body: "People interested in solar energy struggle to find clear information and installers they can trust, and installers need an easy way to reach customers.",
      },
      {
        id: "solution",
        title: "Solution",
        items: [
          "Separate sign-up for customers and sellers.",
          "Sellers create and manage their shop and products.",
          "Solar-energy guides for customers.",
          "Customer reviews of shops.",
        ],
      },
      {
        id: "how-it-works",
        title: "How it works",
        body: "React + Tailwind front end → REST API → Node / Express back end → MySQL. The data links sellers, customers, shops, products, reviews and images.",
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Turned Figma designs into React + Tailwind pages",
          "Connected the pages to the REST API",
          "Tested the back-end API with Postman (create, read, update, delete); fixed front-end–back-end issues",
          "Changed back-end logic when integration blocked delivery",
        ],
      },
      {
        id: "outcomes",
        title: "Outcome",
        items: [
          "At the hackathon demo the database was not ready yet, so we showed mock data instead of presenting unfinished features as done.",
          "By the final submission, every create, read, update and delete operation worked with the database.",
        ],
      },
      {
        id: "learnings",
        title: "What I learned",
        body: "A working product depends on the UI, APIs, data structure and back end together, not on screens alone.",
      },
    ],
  },
  {
    slug: "suan-thonburi-rom-park-safety",
    title: "Suan Thonburi Rom Park Safety",
    where: "DSI101 Design Thinking · KMUTT",
    kind: "Academic",
    academicRank: 5,
    categories: ["Academic", "Design Thinking"],
    role: "User Research · Problem Definition · Prototyping · User Testing",
    event: "DSI101 · Design Thinking",
    period: "2024", // owner, 2026-12-13 (slides dated November 2024)
    date: "2024-11",
    summary: "Using Design Thinking to help people feel safer at a public park near KMUTT after dark.",
    statusNote: "A first-year course project. Scores are user-testing feedback, not a deployed safety system.",
    tags: ["Design Thinking", "User Research", "Prototyping", "User Testing"],
    // Tier 2 (card with a picture). Cover = the 3D model from slide 14 (owner, 2026-12-13).
    tier: 2,
    thumbnail: {
      src: "/images/projects/suan-thonburi-rom-park-safety/cover.webp",
      alt: "3D model of the Emergency Alarm Box, labelled siren, transmitter, camera, waterproof window and push button.",
    },
    deck: {
      title: "Presentation slides",
      context: "Group 8 · DSI101 Design Thinking",
      slides: suanThonburiDeck,
    },
    caseStudy: [
      {
        id: "problem",
        title: "Problem",
        body: "Field visits and interviews found safety worries after dark: poor lighting, secluded paths, theft and too few guards for a large park. We asked: how might we help park users get help quickly when security can't cover every area?",
      },
      {
        id: "solution",
        title: "Three concepts, tested with users",
        items: [
          "Emergency Alarm Box, a button that sends an alert and location to security: 4.53 / 5.",
          "Guardian Robot, a patrol robot with camera and sensors: 4.00 / 5; users worried about cost, upkeep and privacy.",
          "Suan Thon Guard, a website for safety volunteers: 3.63 / 5; 73.68% weren't interested in volunteering.",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Field interviews and observation",
          "Personas, user journey and the problem statement",
          "Building and presenting prototypes",
          "Collecting and reading user-testing feedback",
        ],
      },
      {
        id: "learnings",
        title: "What I learned",
        body: "My first hands-on Design Thinking project: separate assumptions from evidence, and use prototypes to learn rather than to finish. The best idea was the simplest one, not the most advanced.",
      },
    ],
  },
  {
    // Owner, 2026-12-13: Introduction to Business, start a business from 120 baht; the group earned
    // the most in the class over two weeks. Numbers below are from the group's own slides.
    slug: "brownie-business",
    title: "Brownie Business Challenge",
    where: "DSI204 Introduction to Business · KMUTT",
    kind: "Academic",
    academicRank: 1,
    categories: ["Academic", "Business"],
    role: "Online & Direct Sales · Busking-show MC",
    event: "DSI204 · Introduction to Business",
    period: "August – September 2024",
    date: "2024-08",
    achievement: "Highest revenue in the class",
    summary: "A two-week class challenge: start a business from 120 baht. Our team resold brownies and earned the most in the class.",
    stats: [
      { value: "118", label: "Boxes sold in 12 days" },
      { value: "14,160", label: "Baht in sales" },
      { value: "7,080", label: "Baht profit" },
      { value: "#1", label: "Revenue in the class" },
    ],
    tags: ["Sales", "Pricing", "Social Media", "Teamwork"],
    tier: 2,
    thumbnail: {
      src: "/images/projects/brownie-business/01.webp",
      alt: "The team taking a selfie on selling day, one holding a cardboard collection box.",
      position: "50% 30%",
    },
    photoSets: [
      {
        id: "selling",
        title: "Selling days",
        context: "August – September 2024",
        note: "The brownies we sold, and the busking show that added to our income.",
        // feature + 2 tall = 2 full rows on lg (4 columns) and 4 full rows on phones.
        images: [
          { src: "/images/projects/brownie-business/01.webp", width: 1602, height: 1037, alt: "The team taking a selfie on selling day, one holding a cardboard collection box.", span: "feature", position: "50% 35%" },
          { src: "/images/projects/brownie-business/02.webp", width: 763, height: 1019, alt: "Two wrapped chocolate-almond brownies held up in front of a box of stock.", span: "tall" },
          { src: "/images/projects/brownie-business/03.webp", width: 769, height: 1037, alt: "The busking show: performers with microphones in front of an outdoor stage, two donation boxes on chairs.", span: "tall" },
        ],
      },
    ],
    deck: {
      title: "Presentation slides",
      context: "DSI204 Introduction to Business · KMUTT",
      slides: brownieDeck,
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "The Introduction to Business brief: start a real business from 120 baht and run it for two weeks. Our team of six bought brownies from a factory and resold them.",
      },
      {
        id: "approach",
        title: "Approach",
        items: [
          "Tested demand with pre-orders on social media before buying stock.",
          "Posted at the times people are most active online.",
          "Kept the price low: 10 baht a piece, 120 baht for a box of 12 (cost: half of that).",
          "Sold online and face to face, with pick-up points and delivery.",
          "Asked buyers to tell their friends.",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Sold online and face to face.",
          "Hosted the team’s busking show, which added 1,757.95 baht to our income.",
        ],
      },
      {
        id: "outcomes",
        title: "Outcome",
        items: [
          "118 boxes sold in 12 days (29 August – 11 September 2024).",
          "14,160 baht in sales and 7,080 baht profit; 8,957.95 baht with the busking show.",
          "The highest revenue in the class.",
        ],
      },
      {
        id: "learnings",
        title: "What we would improve",
        items: [
          "Some buyers found the brownies too sweet, so taste matters for repeat orders.",
          "Run promotions, such as a lower price or a free piece for bigger orders.",
          "Open an official page and ask buyers to post reviews and tag us.",
          "Sell through local shops on a profit share to reach new customers.",
        ],
      },
    ],
  },
  {
    // Owner, 2026-12-13: a second project from Introduction to Business (same team). Facts from the slides.
    // Role from the owner (2026-12-13): field interviews, insight summary, Business Model Canvas.
    // TODO(owner): exact period.
    slug: "mai-bin-karaoke",
    title: "Mai Bin Karaoke",
    where: "DSI204 Introduction to Business · KMUTT",
    kind: "Academic",
    academicRank: 33,
    categories: ["Academic", "Business Idea"],
    role: "Field Interviews · Insights · Business Model Canvas",
    event: "DSI204 · Introduction to Business",
    period: "2024",
    date: "2024",
    summary: "A business idea for a private, self-service karaoke booth near KMUTT, booked and paid for in an app.",
    statusNote: "A class business idea. The booth and the app were not built.",
    stats: [
      { value: "12", label: "Student interviews" },
      { value: "12 / 12", label: "Said they would use it" },
      { value: "160", label: "Baht an hour for 4 people, accepted" },
    ],
    tags: ["User Interviews", "Business Model Canvas", "Service Design"],
    tier: 2,
    thumbnail: {
      src: "/images/projects/mai-bin-karaoke/cover.webp",
      alt: "Concept sketch of the Mai Bin karaoke booth beside a mock-up of its booking app.",
      position: "50% 45%",
    },
    deck: {
      title: "Presentation slides",
      context: "DSI204 Introduction to Business · KMUTT",
      slides: maiBinDeck,
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "Students near KMUTT wanted a private place to unwind with friends, but there was no karaoke nearby.",
      },
      {
        id: "research",
        title: "Research",
        body: "We interviewed 12 KMUTT students.",
        items: [
          "Most go with 4–6 friends and sing for 1–2 hours.",
          "Most pay by QR scan, but some still pay cash.",
          "Most prefer self-service for privacy; some want staff on call for problems.",
          "All 12 would use a booth near campus, 1–4 times a month, at 160 baht an hour for 4 people.",
        ],
      },
      {
        id: "solution",
        title: "Solution",
        body: "A self-service karaoke booth with its own app.",
        items: [
          "Book a time and pay in the app; pay in the app or with cash at the booth.",
          "The door opens only with the booking QR code.",
          "Lights turn on and off by themselves, with a warning before time runs out.",
          "Loyalty points for free hours.",
        ],
      },
      {
        id: "business",
        title: "Business model",
        items: [
          "Customers: KMUTT students and young people who sing karaoke with friends.",
          "Revenue: hourly booth fees (80%) and song ads on the booth screen (20%).",
          "Promotion: 20 baht off each hour, up to the third hour.",
        ],
      },
      {
        id: "contribution",
        title: "My role",
        items: [
          "Interviewed students in person, on and around campus.",
          "Summarised the interviews into the team’s key insights.",
          "Built the Business Model Canvas.",
        ],
      },
    ],
  },
  {
    // Owner, 2026-12-13: an individual assignment in the same course. Facts from her slides.
    slug: "opportunity-list",
    title: "Opportunity List",
    where: "DSI204 Introduction to Business · KMUTT",
    kind: "Academic",
    academicRank: 34,
    categories: ["Academic", "Business Idea"],
    role: "Individual assignment",
    event: "DSI204 · Introduction to Business",
    period: "2024",
    date: "2024",
    summary: "An individual assignment: take two news stories, one Thai and one international, and list ten business opportunities for each problem.",
    stats: [
      { value: "2", label: "News stories" },
      { value: "20", label: "Business opportunities" },
    ],
    tags: ["Opportunity Spotting", "Problem Analysis", "Ideation"],
    tier: 2,
    thumbnail: {
      src: "/images/projects/opportunity-list/cover.webp",
      alt: "Cover slide reading Opportunity List, DSI204 Introduction to Business.",
      position: "30% 50%",
    },
    deck: {
      title: "Presentation slides",
      context: "DSI204 Introduction to Business · KMUTT",
      slides: opportunityDeck,
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "Each student picked two news stories and turned the problem in each one into business opportunities.",
      },
      {
        id: "problem",
        title: "The news",
        groups: [
          {
            label: "Thailand: floods in Phrae",
            items: [
              "The Yom River overflowed into 8 districts, 42 subdistricts and 185 villages.",
              "Some bridges were cut, so roads could not be used.",
            ],
          },
          {
            label: "International: clear-air turbulence",
            items: [
              "Climate change is making turbulence in clear skies more frequent and more severe.",
              "Radar cannot detect it, so pilots have to judge it by eye.",
            ],
          },
        ],
      },
      {
        id: "solution",
        title: "Opportunities",
        body: "Ten for each story; five of each are below, and all twenty are in the slides.",
        groups: [
          {
            label: "Floods",
            items: [
              "Temporary shelters on safe ground.",
              "Donation collection and delivery.",
              "Delivering goods by boat.",
              "Rain sensors and a flood-warning app.",
              "Flood-resistant house design.",
            ],
          },
          {
            label: "Turbulence",
            items: [
              "AI software that forecasts turbulence for route planning.",
              "Laser or LIDAR sensors that detect clear-air turbulence.",
              "Real-time turbulence alerts for passengers.",
              "Simulator training for pilots and cabin crew.",
              "Turbulence insurance for airlines and passengers.",
            ],
          },
        ],
      },
    ],
  },
  {
    // Owner, 2026-12-13: Digital Marketing class project. The owner asked for a written case study
    // instead of the class slides (not published); facts below are from those slides.
    // TODO(owner): her role, team or individual, period, course code.
    slug: "kepa-karaoke",
    title: "Kepa Karaoke",
    where: "Digital Marketing · KMUTT",
    kind: "Academic",
    academicRank: 32,
    categories: ["Academic", "Digital Marketing"],
    event: "Digital Marketing · KMUTT",
    summary: "A digital marketing plan for a made-up karaoke shop near Siam, built for teens and students who love to sing, dance and film it.",
    statusNote: "A class marketing plan. Kepa Karaoke is not a real shop, and the shop and room pictures are AI-generated concept images.",
    tags: ["Digital Marketing", "Customer Persona", "Value Proposition", "Pricing", "Content Strategy"],
    tier: 2,
    thumbnail: {
      src: "/images/projects/kepa-karaoke/brand.webp",
      alt: "The Kepa Karaoke logo and its mascot, a pink character in a blue beanie holding a microphone.",
    },
    photoSets: [
      {
        id: "concept",
        title: "Brand and concept",
        context: "Logo, mascot and AI-generated concept images",
        note: "The shop does not exist; these pictures show the idea.",
        // feature + wide + 2 singles = 2 full rows on lg (4 columns) and 4 full rows on phones.
        images: [
          { src: "/images/projects/kepa-karaoke/storefront.webp", width: 1464, height: 1377, alt: "Concept image of the Kepa Karaoke shop front, with the mascot waving at the door.", span: "feature" },
          { src: "/images/projects/kepa-karaoke/brand.webp", width: 1600, height: 800, alt: "The Kepa Karaoke logo and its mascot.", span: "wide", position: "50% 50%" },
          { src: "/images/projects/kepa-karaoke/battle-room.webp", width: 912, height: 708, alt: "Concept image of a neon battle room where friends sing and dance against each other." },
          { src: "/images/projects/kepa-karaoke/princess-room.webp", width: 711, height: 714, alt: "Concept image of a princess-themed room with costumes and a castle backdrop." },
        ],
      },
    ],
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "The class brief: build a digital marketing plan for a business in four parts, from market research to a campaign. Ours was Kepa Karaoke. The name comes from “ไปเกะปะ?”, how Thai teens ask friends to go and sing.",
      },
      {
        id: "research",
        title: "Customers",
        items: [
          "Students and young workers aged 15–25 around Siam, on their phones 6–14 hours a day.",
          "They find places on TikTok and Facebook, read reviews, then book on their phone.",
          "They come after exams, after work and on birthdays, and want a fair price.",
          "Pain points: dirty rooms, missing songs, glass rooms with no privacy, and promotions that never reach them.",
        ],
      },
      {
        id: "insights",
        title: "Competitors",
        body: "We compared three karaoke shops around Siam: Sound Check, Blu-O and Manekineko. None of them is built for making content.",
        items: [
          "Our difference: sing-and-dance battles with scores, even against other rooms.",
          "Themed rooms, props and photo and video gear for TikTok and Instagram.",
        ],
      },
      {
        id: "solution",
        title: "The shop",
        items: [
          "Themed rooms, such as a princess room and a neon battle room.",
          "Search for a song that isn’t there, and the shop gets the request.",
          "Book online, and control the songs and microphones from your phone.",
          "Food and drinks, room props, and a free ice cream on the first visit.",
        ],
      },
      {
        id: "business",
        title: "Price and channels",
        items: [
          "Rooms priced by size and hours, from S (2–3 people) to XL (10–15), so bigger groups pay less each.",
          "A 79-baht yearly membership: 5% off, 10% for students, birthday games.",
          "Members-only deals and flash coupons in LINE OA for quiet hours.",
          "Digital tools: online booking, automatic payment, song control on the web, food ordering.",
        ],
      },
      {
        id: "go-to-market",
        title: "Campaign",
        items: [
          "TikTok first, with Instagram Reels for reach and highlights for prices and booking.",
          "Content: dance challenges, room tours, behind the scenes and customer duets.",
          "Search keywords such as “karaoke near Siam” and “secret karaoke spot in Bangkok”.",
          "A planned influencer: the boy band BUS, to show that it’s more fun, and cheaper, as a group.",
          "Success = people stop on the video, visit the profile, then message to ask or book.",
        ],
      },
    ],
  },
  {
    // Owner, 2026-12-13: Personnel Management group report (group of 7). Facts from the report only;
    // teammates' names, student IDs, e-mails, ID photos and the lecturer's name are left out, and so are
    // the report's "Office" photos that show employees. Visit photos supplied by the owner (2026-12-13). TODO(owner): her part in the study, exact period.
    slug: "humanica-gen-z-hr",
    title: "HR Strategy for Gen Z at Humanica",
    where: "Personnel Management · KMUTT",
    kind: "Academic",
    academicRank: 27,
    categories: ["Academic", "HR Strategy"],
    event: "Personnel Management · KMUTT",
    organization: "Humanica Public Company Limited",
    period: "2025",
    date: "2025",
    summary: "A group field study of how Humanica, a Thai HR-tech company, attracts, develops and pays Gen Z employees, with ideas to keep new graduates longer.",
    tags: ["Field Research", "In-depth Interview", "Observation", "HR Strategy"],
    tier: 2,
    thumbnail: {
      src: "/images/projects/humanica/visit-group.webp",
      alt: "Our group with two Humanica hosts in front of the Humanica logo wall.",
      position: "50% 45%",
    },
    photoSets: [
      {
        id: "visit",
        title: "The visit",
        context: "Humanica office, Bangkok",
        // feature + 2 wide = 2 full rows on lg (4 columns) and 4 full rows on phones.
        images: [
          { src: "/images/projects/humanica/visit-group.webp", width: 1310, height: 982, alt: "Our group with two Humanica hosts in front of the Humanica logo wall.", span: "feature", position: "50% 45%" },
          { src: "/images/projects/humanica/visit-interview.webp", width: 1477, height: 1108, alt: "The interview: students and Humanica staff around a white meeting table.", span: "wide" },
          { src: "/images/projects/humanica/visit-lobby.webp", width: 1280, height: 960, alt: "Humanica hosts talking with the students in the lobby.", span: "wide", position: "50% 40%" },
        ],
      },
      {
        id: "office",
        title: "Human Space",
        afterDeck: true,
        context: "Staff areas photographed during the visit, with permission",
        // feature + 4 singles = 2 full rows on lg (4 columns) and 4 full rows on phones.
        images: [
          { src: "/images/projects/humanica/sign.webp", width: 800, height: 597, alt: "The Human Space sign above a long counter with bar stools.", span: "feature" },
          { src: "/images/projects/humanica/lounge.webp", width: 800, height: 578, alt: "A lounge with a grey corner sofa beside a staircase." },
          { src: "/images/projects/humanica/foosball.webp", width: 800, height: 573, alt: "A foosball table in front of a shelf of plants and a screen." },
          { src: "/images/projects/humanica/gym.webp", width: 800, height: 594, alt: "The staff gym with treadmills, weights and a punching bag." },
          { src: "/images/projects/humanica/massage.webp", width: 800, height: 593, alt: "A quiet rest room with massage chairs and armchairs." },
        ],
      },
    ],
    deck: {
      title: "Presentation slides",
      context: "Personnel Management · KMUTT",
      slides: humanicaDeck,
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "A Personnel Management field study, done as a group of seven: how does a tech company attract, keep and grow Gen Z staff? We studied Humanica, a Thai HR-tech company that still hires many new graduates.",
      },
      {
        id: "research",
        title: "Research",
        items: [
          "An in-depth interview with Humanica's HR management, with open questions in four parts: attraction, retention and growth, pay and benefits, and the future of work.",
          "Observation of the office: layout, how people work together, and how the shared areas are used.",
          "Photos of the workspace, taken with permission.",
        ],
      },
      {
        id: "insights",
        title: "Findings",
        groups: [
          {
            label: "Strengths",
            items: [
              "Still hires new graduates, and sees them as the people who bring new ideas to HR tech.",
              "Hiring looks at attitude, adaptability and teamwork more than grades, with a refer-a-friend programme.",
              "Same starting salary from every university; raises and bonuses after year one follow real results.",
            ],
          },
          {
            label: "Challenges",
            items: [
              "New graduates work at the office five days a week, which goes against what most Gen Z want.",
              "The HR team told us many new graduates leave within 1–1.5 years, after about six months of training.",
              "Plenty of online courses, but few people take them.",
            ],
          },
        ],
      },
      {
        id: "solution",
        title: "Recommendations",
        items: [
          "Office every day only for the first six months, then hybrid work, such as two days from home a week.",
          "A career path review with each person's manager after one year.",
          "Count key online courses towards KPIs, raises or bonuses.",
        ],
      },
      {
        id: "learnings",
        title: "What I learned",
        items: [
          "Attitude and culture fit can matter more than grades.",
          "Flexibility is a tool, not a trend to copy: strict office rules help new people learn fast, but can cost the company its people.",
        ],
      },
    ],
  },
  {
    // Owner, 2026-12-13: Personnel Management group assignments (same course and group as Humanica).
    // TODO(owner): her part (the PDF named after her student ID holds only the workforce-analysis video
    // link), exact period, whether the video may be linked.
    slug: "tham-fun-clinic-hr",
    title: "Tham Fun Clinic HR System",
    where: "Personnel Management · KMUTT",
    kind: "Academic",
    academicRank: 28,
    categories: ["Academic", "HR Strategy"],
    event: "Personnel Management · KMUTT",
    period: "2025",
    date: "2025",
    summary: "A made-up dental clinic near KMUTT, and the HR system our group designed for it: hiring, talent management, a development plan, and OKRs and KPIs.",
    statusNote: "A class project. Tham Fun Clinic is not a real clinic.",
    tags: ["Workforce Planning", "Recruitment", "Talent Management", "OKR & KPI", "HR Development"],
    tier: 2,
    // Owner-supplied AI illustration (2026-12-16).
    thumbnail: {
      src: "/images/projects/tham-fun-clinic/cover.webp",
      alt: "Illustration: a dental clinic building with a tooth logo, a staff team looking at a tablet, and floating icons for hiring, training, scheduling and performance.",
    },
    deck: {
      title: "Assignment pages",
      context: "Personnel Management · KMUTT",
      slides: thamFunDeck,
      aspect: "1131 / 1600",
    },
    caseStudy: [
      {
        id: "context",
        title: "Context",
        body: "Across the Personnel Management course, our group invented Tham Fun Clinic, a dental clinic near KMUTT Bang Mod, and built its HR system one assignment at a time. The name is a pun: “tham fan” (dental work) becomes “tham fun” (make dreams).",
      },
      {
        id: "approach",
        title: "Hiring",
        items: [
          "A workforce analysis of the roles the clinic needs.",
          "Job posts for five roles: dentist, dental assistant, receptionist, housekeeper and branch manager, each with pay, duties and requirements.",
          "A benefits poster: 15,000–45,000+ baht a month, a 5,000-baht dental budget per family each quarter, family scholarships, a yearly trip, 10 days of leave and insurance.",
        ],
      },
      {
        id: "solution",
        title: "Talent management",
        body: "Six steps, planned for each role.",
        items: [
          "Sourcing: dental schools, vocational colleges, job sites with referral rewards, local agencies, and LinkedIn or headhunters for managers.",
          "Screening and selection: document checks, a DISC or EQ test, a 15-minute pre-screen, then behavioural, role-play, team and final interviews.",
          "Deployment: a buddy system for assistants and shifts that match patient peak hours.",
          "Development and retention: workshops and mentoring, training funds, rewards based on patient feedback, and job rotation.",
        ],
      },
      {
        id: "business",
        title: "Development plan",
        items: [
          "Strengths: specialist knowledge, a close team, modern equipment.",
          "Weaknesses: weak customer-service skills, no clear career path, unstructured team communication.",
          "Training in English and Chinese, electronic health records and CRM, plus a career path for every role.",
        ],
      },
      {
        id: "how-it-works",
        title: "Measuring performance",
        items: [
          "Four clinic OKRs, such as patient satisfaction of 90% or more and waits under 15 minutes.",
          "Five-level KPI scales for dentists and dental assistants.",
          "Feedback from managers, teammates and patients, a 9-box grid to spot future leaders, and monthly patient reports.",
        ],
      },
    ],
  },
  {
    // Owner, 2026-12-14: "Project Progress" PDF. TODO(owner): her part, period, whether the site was built.
    slug: "sitsum",
    title: "SITSUM Sheet Marketplace",
    where: "Web Technology and Database · KMUTT",
    kind: "Academic",
    academicRank: 11,
    categories: ["Academic", "Web & Database"],
    event: "Web Technology and Database · Programming for Digital Services",
    summary: "A website for SIT students to buy and sell study summary sheets, planned with requirements, an ER diagram, a data dictionary, SQL queries and Figma screens.",
    statusNote: "A class project. The screens shown are Figma designs.",
    tags: ["Requirements", "ER Diagram", "Data Dictionary", "SQL", "Figma"],
    tier: 2,
    thumbnail: { src: "/images/projects/sitsum/cover.webp", alt: "Figma home screens of SITSUM with a grid of sheet cards." },
    deck: { title: "Presentation slides", context: "Web Technology and Database · KMUTT", slides: sitsumDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Each group designed a website with a database, using what we learned in Web Technology and Database and Programming for Digital Services. We chose a marketplace where students of the School of Information Technology, KMUTT, can share and sell their summary sheets." },
      { id: "solution", title: "Features", items: ["Sign up and log in.", "Sellers upload a sheet and describe it.", "Buyers preview a sheet before they buy.", "Online payment, then download."] },
      { id: "how-it-works", title: "Database", items: ["An ER diagram linking users, payments, orders, order details, posted sheets, courses, reviews and purchase history.", "A data dictionary for every table: fields, types, keys and examples.", "SQL queries that answer questions such as who placed an order, what each user reviewed and which course a sheet belongs to."] },
      { id: "approach", title: "Design", body: "Figma screens for login, home, notifications, history, selling, a seller dashboard, reviews and the account page." },
    ],
  },
  {
    // Owner, 2026-12-14: "Song Wat" PDF, Digital Marketing (same group as Kepa Karaoke). TODO(owner): her part, period.
    slug: "song-wat-tourism-research",
    title: "Song Wat Tourist Research",
    where: "Digital Marketing · KMUTT",
    kind: "Academic",
    academicRank: 29,
    categories: ["Academic", "Field Research"],
    event: "Digital Marketing · KMUTT",
    summary: "Field research in Song Wat and Talad Noi, Bangkok: we walked the area, interviewed six tourists and suggested digital tools that make it easier to explore.",
    tags: ["Field Research", "User Interviews", "Customer Journey", "Digital Marketing"],
    tier: 2,
    thumbnail: { src: "/images/projects/song-wat/cover.webp", alt: "A hand-drawn style map of the Song Wat and Talad Noi area with the places we surveyed." },
    deck: { title: "Presentation slides", context: "Digital Marketing · KMUTT", slides: songWatDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Three missions: survey the area, interview tourists, then analyse what we found and recommend digital tools." },
      { id: "research", title: "What we saw", items: ["Talad Noi Museum plays a history clip with Thai, English and Chinese subtitles, and has QR codes.", "Plenty of signs around Talad Noi, but they are scattered and easy to miss.", "Song Wat Road has street art, but little information about it."] },
      { id: "insights", title: "What tourists told us", body: "Six tourists, aged 16 to 45, five from Thailand and one from England.", items: ["Google Maps shortcuts lead them down confusing lanes.", "Most never scan the QR codes; they walk and read quickly.", "They want the story behind the street art and where to eat."] },
      { id: "solution", title: "Recommendations", items: ["A map app with food and café spots and routes to the main sights.", "QR codes in several languages on history signs.", "Clear signs that are easy to see from far away.", "Trip plans shared by earlier visitors."] },
    ],
  },
  {
    // Owner, 2026-12-14: "Inthanin" PDF (team name matches the DSI204 group). TODO(owner): course, her part, period.
    slug: "inthanin",
    title: "Inthanin Business Study",
    where: "Business study · KMUTT",
    kind: "Academic",
    academicRank: 31,
    categories: ["Academic", "Business"],
    summary: "A group study of Inthanin, Bangchak's coffee brand: who its customers are, what value it delivers, and what 18 customers and the staff told us at a branch.",
    tags: ["Customer Research", "Value Proposition", "Field Interviews"],
    tier: 2,
    thumbnail: { src: "/images/projects/inthanin/cover.webp", alt: "Cover slide: the Inthanin logo over a photo of an Inthanin shop." },
    deck: { title: "Presentation slides", context: "KMUTT", slides: inthaninDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Inthanin is a coffee brand of the Bangchak group, open since 2006. We looked at its customers (students, school staff and people who like good coffee), the value it offers and its channels." },
      { id: "research", title: "Research", body: "We interviewed and observed 18 customers at a branch, and talked to the staff." },
      { id: "insights", title: "Findings", items: ["72.2% liked the taste and felt it was worth the price.", "27.8% found the drinks too strong and went to other shops.", "Busiest from 8 to 10 am and at lunch; promotions sell more."] },
      { id: "solution", title: "Recommendations", items: ["Listen to customer feedback and act on it.", "Run more promotions.", "Let customers choose sweetness and strength."] },
    ],
  },
  {
    // Owner, 2026-12-14: personal project, made alone: character design to the web game, code written with AI.
    // Facts from the business-man repo (commits 24–28 Oct 2026). liveUrl from the owner, 2026-12-14.
    slug: "my-bubble-tea-journey",
    title: "My Bubble Tea Journey",
    where: "Personal project · 3D web game",
    kind: "Personal",
    categories: ["Personal", "Game", "Business Simulation"],
    role: "Solo: game and character design, AI-assisted build",
    period: "October 2026",
    date: "2026-10",
    summary: "A 3D business game in the browser: research a location, pick a strategy and prices, open a bubble tea shop and read the day's profit and loss. I designed the characters and built it with AI writing the code.",
    statusNote: "A personal project. Demo, chapter 1.",
    tags: ["Game Design", "Character Design", "Business Simulation", "AI-assisted Development", "Three.js"],
    liveUrl: "https://business-man-eight.vercel.app/",
    tier: 2,
    thumbnail: { src: "/images/projects/bubble-tea/cover.webp", alt: "Title screen: five chibi characters and a white cat in front of a pink Bubble Tea shop, with the game menu on the left." },
    photoSets: [
      {
        id: "screens",
        title: "In the game",
        context: "Demo · Chapter 1",
        images: [
          { src: "/images/projects/bubble-tea/research.webp", width: 1440, height: 810, alt: "Market research at the university location: survey and interview options, with customers walking past the shop." },
          { src: "/images/projects/bubble-tea/strategy.webp", width: 1440, height: 810, alt: "Choosing a strategy against a rival shop: compete on price, creative menu, fast service or shop atmosphere, each with pros, cons and a cost." },
          { src: "/images/projects/bubble-tea/market.webp", width: 1440, height: 810, alt: "Buying ingredients at the market, with a shopping list of quantities and the total cost." },
          { src: "/images/projects/bubble-tea/summary.webp", width: 1440, height: 810, alt: "End-of-day summary: revenue, cost of goods, rent, wages and profit, next to customer reviews." },
        ],
      },
    ],
    caseStudy: [
      { id: "context", title: "Story", body: "A programmer loses their job to AI, meets Miyu, and decides to open a bubble tea shop, maybe with a cat café." },
      { id: "how-it-works", title: "How it plays", items: ["Pick the shop size: a small kiosk or a bubble tea shop with a cat café.", "Survey locations and interview customers before choosing one.", "Choose a strategy (price, creative menu, speed or atmosphere), menus, prices and staff.", "Buy ingredients and furniture, then run the shop for a day.", "Read the profit and loss, reviews and break-even, then plan the next day. Friends can play together online."] },
      { id: "contribution", title: "My part", body: "I made it alone:", items: ["Game idea, story and the business rules behind demand, prices and costs.", "Character designs for the cast, turned into 3D models built in code.", "The web game, built by directing AI to write the code (TypeScript and Three.js).", "Automatic screen checks on phones, tablets and laptops."] },
    ],
  },
  {
    // Owner, 2026-12-14: personal project, link from the owner. Facts from the uni-cost repo (README, PRD,
    // docs/progress.md; commits 18–24 Oct 2026, all by the owner) and the live site.
    // DRAFT(owner-review): role wording, "AI-assisted".
    slug: "unicost-thailand",
    title: "UniCost Thailand",
    where: "Personal project · Web app",
    kind: "Personal",
    categories: ["Personal", "Cost Planning", "Data Research"],
    role: "Solo: product idea, data research, AI-assisted build",
    period: "October 2026",
    date: "2026-10",
    summary: "A web app that helps Thai students and families plan the real cost of university before they choose: tuition, dorms and travel for 5 Bangkok public universities, each figure with its source.",
    statusNote: "A personal project. Pilot data for 5 universities; food and private housing are not covered yet.",
    liveUrl: "https://uni-cost-eight.vercel.app/",
    tags: ["Product Requirements", "Data Research", "Cost Planning", "Data Quality", "AI-assisted Development", "Next.js"],
    tier: 2,
    thumbnail: { src: "/images/projects/unicost-thailand/cover.webp", alt: "UniCost Thailand home page: a search box for universities and programs beside a photo of a university building." },
    photoSets: [
      {
        id: "screens",
        title: "In the app",
        context: "Live site",
        images: [
          { src: "/images/projects/unicost-thailand/universities.webp", width: 1600, height: 900, alt: "University search page with a program search box and cards for the pilot universities." },
          { src: "/images/projects/unicost-thailand/compare.webp", width: 1600, height: 900, alt: "Compare page: pick up to 3 universities and programs under one set of assumptions." },
          { src: "/images/projects/unicost-thailand/quiz.webp", width: 1600, height: 900, alt: "Lifestyle quiz and cost estimator: choose a university and program, then answer short questions." },
          { src: "/images/projects/unicost-thailand/cost-of-living.webp", width: 1600, height: 900, alt: "Cost-of-living page showing which cost categories have verified data, with a comparison table by university." },
        ],
      },
    ],
    stats: [
      { value: "5", label: "Bangkok public universities" },
      { value: "384", label: "Tuition rates from official notices" },
      { value: "12", label: "On-campus dorms" },
      { value: "20", label: "Travel routes" },
    ],
    caseStudy: [
      { id: "problem", title: "Problem", body: "Students piece together tuition, rent, food and travel from university sites, maps and forums, so they rarely see the full monthly cost before choosing." },
      { id: "solution", title: "What it does", items: ["Search universities and programs and see tuition from official notices.", "A short lifestyle quiz that estimates costs.", "Compare 2–3 universities under the same assumptions.", "Save a plan in the browser, no account needed."] },
      { id: "approach", title: "Data rules", items: ["Every figure shows its source and the date it was checked.", "Each item is labelled: official, survey, public experience or estimate.", "Missing data says so; no number is guessed."] },
      { id: "contribution", title: "My part", body: "I wrote the product brief and requirements, gathered and checked the data from official sources, and built the app with AI writing the code." },
    ],
  },
  {
    // Owner, 2026-12-14: personal project, link from the owner. Facts from the eng-with-project-signal repo
    // (README, brief; commits 18–19 Oct 2026, all by the owner) and the live site.
    // DRAFT(owner-review): role wording, "AI-assisted".
    slug: "project-signal",
    title: "Project SIGNAL: English Story Game",
    where: "Personal project · Web game",
    kind: "Personal",
    categories: ["Personal", "Learning Game", "Product Design"],
    role: "Solo: game design, story, AI-assisted build",
    period: "October 2026",
    date: "2026-10",
    summary: "A story game for Thai learners to practise English listening and speaking (A2–B1): the player joins a student project team, listens, checks what they understood, then answers out loud.",
    statusNote: "A personal project. Episodes 1–3 are playable.",
    liveUrl: "https://eng-with-project-signal.vercel.app/",
    tags: ["Game Design", "Learning Design", "Storytelling", "Accessibility", "AI-assisted Development", "React"],
    tier: 2,
    thumbnail: { src: "/images/projects/project-signal/cover.webp", alt: "Choose Your Path screen: role cards for Business Analyst, Data Analyst, Project Manager, UX Researcher and Developer." },
    photoSets: [
      {
        id: "screens",
        title: "In the game",
        context: "Live site",
        images: [
          { src: "/images/projects/project-signal/episode.webp", width: 1600, height: 900, alt: "Episode 1 intro: the situation, the listening goal, key words and the speaking mission." },
          { src: "/images/projects/project-signal/scene.webp", width: 1600, height: 900, alt: "A story scene: chapter title, the task to understand the project brief, and a night-city backdrop." },
          { src: "/images/projects/project-signal/lesson.webp", width: 1600, height: 900, alt: "Lesson after the story, Inside the Analyst's Mind: what we know, assumptions and the next question." },
          { src: "/images/projects/project-signal/missions.webp", width: 1600, height: 900, alt: "Case map: episodes in order, each with its role, listening task and speaking task; later ones locked." },
        ],
      },
    ],
    stats: [
      { value: "3", label: "Playable episodes" },
      { value: "15", label: "Scenes per episode" },
      { value: "6", label: "Team roles to practise" },
    ],
    caseStudy: [
      { id: "problem", title: "Problem", body: "Thai learners often read English well but rarely get to listen and answer out loud in a real work situation." },
      { id: "how-it-works", title: "How it plays", items: ["Each scene: listen, check you understood, say a reply, see what happens.", "You take the lead character's lines in every chapter.", "Speak into the mic, tap \"I said it\" or type; nothing is scored.", "Lessons after each story: sentence patterns, shadowing, a roleplay and a mini case."] },
      { id: "approach", title: "Design choices", items: ["Work English: asking about requirements, reporting a problem, explaining data.", "No account and no backend; progress stays in the browser.", "The mic is optional, asked only after a privacy notice, and nothing is recorded."] },
      { id: "contribution", title: "My part", body: "I designed the game and lessons, wrote the story and dialogue, and built it with AI writing the code." },
    ],
  },
  {
    // Owner, 2026-12-15: SIT Festival (the faculty's 30th anniversary), her own words in chat.
    // Photos: owner-supplied (2026-12-15), uncropped at her request. TODO(owner): month/year, budget figure. DRAFT(owner-review): wording.
    slug: "sit-festival-booth",
    title: "SIT Festival Drawing Booth",
    where: "SIT Festival · 30th anniversary · KMUTT",
    kind: "Experience",
    categories: ["Experience", "Project Management"],
    role: "Booth Lead & Treasurer",
    organization: "School of Information Technology, KMUTT",
    summary: "For the faculty's 30th anniversary, every program ran an activity booth. I led ours, a \"photo booth\" where classmates drew portraits of visitors instead of taking photos, and kept its budget as treasurer.",
    tags: ["Project Management", "Budgeting", "Purchasing", "Scheduling", "Team Coordination"],
    tier: 2,
    thumbnail: { src: "/images/projects/sit-festival-booth/booth.webp", width: 1566, height: 1044, alt: "The SIT 30 DSI booth: a white tent with hand-made letters, bunting and balloons, a drawing photo booth with a Photo Drop slot, and visitors around it." },
    photoSets: [
      {
        id: "brief",
        title: "Planning slides",
        context: "Shared with the class and the design team",
        layout: "diagrams",
        images: [
          { src: "/images/projects/sit-festival-booth/plan-booth.webp", width: 1600, height: 900, alt: "Slide titled Drawing Photo Booth: a colour mock-up of the booth front with a curtain, a SIT 30 sign and drawn portrait samples, next to a pencil sketch of the booth layout.", caption: "The booth idea I showed the whole class, so everyone pictured the same booth." },
          { src: "/images/projects/sit-festival-booth/brief-frame.webp", width: 1600, height: 900, alt: "Brief slide for the photo-booth frame: a 2 × 6 inch paper strip with two empty photo spaces, notes on size, blue and white colours, a 30th-anniversary line, and a deadline.", caption: "One of my brief slides for the design team. The brief covered 4 items: a sticker pack, acrylic keyrings, packaging stickers and this photo-booth frame, each with a size, style and deadline." },
        ],
      },
      {
        id: "festival",
        title: "On the day",
        context: "SIT Festival",
        layout: "diagrams",
        images: [
          { src: "/images/projects/sit-festival-booth/drawing.webp", width: 1566, height: 1044, alt: "A member of the booth team draws a portrait on a small photo-strip card, copying from a phone, with coloured markers on the table." },
        ],
      },
    ],
    stats: [
      { value: "฿5,200", label: "Spent and claimed back" },
      { value: "3", label: "Teams coordinated" },
      { value: "30th", label: "Faculty anniversary" },
    ],
    caseStudy: [
      { id: "context", title: "The brief", body: "Each program ran a booth at SIT Festival. With limited time and a limited budget, our whole class had to design, build and run one." },
      { id: "approach", title: "How I ran it", items: ["Split the class into 3 teams: design (photo frames and giveaways), booth build, and the event-day crew.", "Wrote the design brief (size, quantity, style and deadline for each item) and set the order of work so each team could hand over in time.", "Followed up with every team and joined meetings with lecturers and the other programs' leads.", "As treasurer: costed 21 items in a cost sheet, chose the materials, found the print shops, and paid the shops as items came in.", "Went shopping with each team so every receipt would be valid, then collected all receipts and documents and claimed back ฿5,200."] },
      { id: "problem", title: "A delay", body: "The design team delivered later than planned, but I had built buffer time into the schedule, so the print shop still finished just in time, with no extra cost." },
      { id: "outcomes", title: "Result", body: "The booth ran on the day without problems. When we were short of people, I joined in and drew portraits too." },
    ],
  },
  {
    // Owner, 2026-12-15: teaching-assistant experience at SIT Camp 2026 (her own words in chat).
    // Photos: owner-supplied camp photos (2026-12-15), used uncropped at her request. TODO(owner): camp month/dates.
    slug: "sit-camp-ta",
    title: "SIT Camp 2026 Teaching Assistant",
    where: "SIT Camp 2026 · KMUTT",
    kind: "Experience",
    categories: ["Experience", "Teaching & Mentoring"],
    role: "Teaching Assistant",
    organization: "School of Information Technology, KMUTT",
    date: "2026",
    summary: "Teaching assistant at a 3-day coding camp where high-school students (Grades 10–12) learn to design and build a website, after about a month of preparation with the team.",
    tags: ["Mentoring", "UX/UI Basics", "Figma", "HTML & CSS", "JavaScript", "GitHub & Vercel", "Teamwork"],
    tier: 2,
    thumbnail: { src: "/images/projects/sit-camp-ta/helping.webp", width: 1567, height: 1045, alt: "A teaching assistant leans over a desk to help a camper at a computer, with other campers working in the background." },
    photoSets: [
      {
        id: "camp",
        title: "At the camp",
        context: "SIT Camp 2026",
        layout: "diagrams",
        images: [
          { src: "/images/projects/sit-camp-ta/session.webp", width: 1567, height: 1045, alt: "A teaching assistant in a white shirt and red lanyard stands at the side of the room during a session, with a camper seated in front." },
        ],
      },
    ],
    stats: [
      { value: "3", label: "Camp days" },
      { value: "~1 month", label: "Preparation" },
    ],
    caseStudy: [
      { id: "context", title: "The camp", body: "SIT Camp 2026 teaches high-school students (Grades 10–12) to design and build their own website in three days." },
      { id: "approach", title: "Preparation", items: ["About a month of team meetings before the camp.", "Re-studied everything the students would learn: UX/UI design basics, Figma, HTML, CSS, JavaScript, GitHub and Vercel."] },
      { id: "contribution", title: "My role", items: ["Stayed in every session to help students who fell behind or got stuck.", "Answered questions so everyone could keep up, learn and enjoy the camp."] },
      { id: "learnings", title: "Daily feedback", body: "After each day the team reviewed what went well and what didn't, and changed the plan so the next day ran better." },
    ],
  },
  {
    // Owner, 2026-12-14: personal project; she wrote the whole story herself and plans to make it a game. 
    slug: "reborn-as-foi-thong",
    title: "Reborn as Foi Thong",
    where: "Personal project · Interactive story",
    kind: "Personal",
    categories: ["Personal", "Interactive Story"],
    role: "Writer",
    summary: "A story I wrote myself, based on the Thai classic Khun Chang Khun Phaen: you are reborn as Wanthong's dog, and your choices lead to different endings. I plan to turn it into a game.",
    statusNote: "A personal project. The story is written; the game is planned.",
    tags: ["Storytelling", "Game Writing", "Interactive Design", "Thai Literature"],
    tier: 2,
    thumbnail: { src: "/images/projects/foi-thong/cover.webp", alt: "Title card reading Reborn as Foi Thong in Thai, with a cartoon dog holding a bone." },
    deck: { title: "Presentation slides", context: "Personal project", slides: foiThongDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "A clickable slide story about Wanthong, in the episode where Khun Chang petitions the king. It starts by asking what you think of the phrase “two-hearted Wanthong”, then you are reborn as Foi Thong, Wanthong's dog." },
      { id: "solution", title: "How it plays", items: ["134 slides, linked like a game.", "Choice buttons on screen jump to different scenes.", "Dialogue boxes name who is speaking, over scene pictures.", "Several endings: bad, normal and happy."] },
      { id: "contribution", title: "My part", body: "I wrote the whole story myself: the plot, the choices, the dialogue and the endings." },
      { id: "status", title: "Next", body: "I plan to turn the story into a game." },
    ],
  },
  {
    // Owner, 2026-12-14: "English Presentation" PDF, LNG220, 19 Nov 2025. Her name is on the topic slide.
    slug: "internet-for-learning",
    title: "Using the Internet to Learn",
    where: "LNG220 · KMUTT",
    kind: "Academic",
    academicRank: 35,
    categories: ["Academic", "English Presentation"],
    role: "Topic introduction",
    event: "LNG220 · KMUTT",
    period: "November 2025",
    date: "2025-11",
    summary: "A group presentation in English on how students can use the internet to study better: time management, AI tools and working on group projects online.",
    tags: ["Presentation", "English", "Digital Tools"],
    tier: 2,
    thumbnail: { src: "/images/projects/english-presentation/cover.webp", alt: "Topic slide: How can students use the internet effectively?, with three icons for the three parts." },
    deck: { title: "Presentation slides", context: "LNG220 · KMUTT", slides: englishDeck, aspect: "1600 / 792" },
    caseStudy: [
      { id: "context", title: "Context", body: "An English presentation for LNG220 on one question: how can students use the internet effectively?" },
      { id: "solution", title: "Main points", items: ["Time management: plan and keep track with apps such as Lunatask.", "AI tools such as ChatGPT and Gemini to explain, summarise and improve ideas.", "Group presentations with Canva, Google Docs, Google Drive, YouTube and Pinterest."] },
      { id: "contribution", title: "My part", body: "I introduced the topic and the outline." },
    ],
  },
  {
    // Owner, 2026-12-14: very important project; she wrote almost all of the report. Owner asked NOT to say solo/team, only what was done.
    // Source: "DAP 20250424 TSB Go Plus.pdf" (17 pages). Cover page (11 names, IDs, e-mails, photos), screen captions (names + IDs) and references left out.
    // A class proposal to improve the real TSB Go Plus app; no affiliation with Thai Smile Bus.
    // Owner, 2026-12-14: DSI108 Digital Application Program, February – April 2025. DRAFT(owner-review): "What I did".
    slug: "tsb-go-plus",
    title: "TSB Go Plus Bus App Redesign",
    where: "DSI108 Digital Application Program · KMUTT",
    kind: "Academic",
    academicRank: 2,
    categories: ["Academic", "Systems Analysis"],
    event: "DSI108 Digital Application Program · KMUTT",
    period: "February – April 2025",
    date: "2025-04",
    summary: "A systems analysis and design report for Thai Smile Bus's tracking app: from 1-star reviews to root causes, requirements, data models, a database and new screens.",
    statusNote: "Class project: analysis and design, not built.",
    tags: ["Systems Analysis", "Requirements", "DFD", "ER Diagram", "Database Design", "UX/UI"],
    tier: 2,
    thumbnail: { src: "/images/projects/tsb-go-plus/cover.webp", alt: "Four redesigned app screens: the route map, one route with arrival times, the list of stops and a satisfaction score." },
    photoSets: [
      {
        id: "analysis",
        title: "Analysis and system models",
        context: "Systems analysis",
        layout: "diagrams",
        images: [
          { src: "/images/projects/tsb-go-plus/diagrams/fishbone.webp", width: 1925, height: 696, caption: "Fishbone diagram: four groups of causes behind an app that does not work well.", alt: "Fishbone diagram: weak app processes, too little customer data, weak technology and staff who do not improve the system." },
          { src: "/images/projects/tsb-go-plus/diagrams/context.webp", width: 1925, height: 945, caption: "Context diagram: the system and the five actors it exchanges data with.", alt: "Context diagram: passengers, staff, the app owner, the bus operator and Google Maps around the bus-tracking system." },
          { src: "/images/projects/tsb-go-plus/diagrams/wbs.webp", width: 1925, height: 517, caption: "Function decomposition (WBS): the seven main functions.", alt: "Work breakdown structure with seven functions, from updating bus data to rating satisfaction." },
          { src: "/images/projects/tsb-go-plus/diagrams/dfd.webp", width: 1925, height: 1266, caption: "Level-0 data flow diagram: seven processes and four data stores.", alt: "Level-0 DFD: processes for bus data, route maps, live positions, alerts, complaints, reports and ratings, with data stores D1 to D4." },
          { src: "/images/projects/tsb-go-plus/diagrams/erd.webp", width: 1925, height: 1117, caption: "ER diagram: four tables linked by bus line.", alt: "ER diagram: Buses linked to Routes, Problems and Satisfactions by bus id." },
          { src: "/images/projects/tsb-go-plus/diagrams/dialogue.webp", width: 1925, height: 807, caption: "Dialogue chart (screen flow): which screens passengers and staff can reach from the home screen.", alt: "Dialogue chart: from the home screen, passenger functions (tracking, complaints, ratings) and staff functions (updating data, handling complaints)." },
        ],
      },
      {
        id: "database",
        title: "Database design",
        context: "Data dictionary",
        layout: "diagrams",
        images: [
          { src: "/images/projects/tsb-go-plus/diagrams/db-buses.webp", width: 1925, height: 693, caption: "Buses: bus line, direction and number of buses.", alt: "Data dictionary table for buses with id, direction and number of buses." },
          { src: "/images/projects/tsb-go-plus/diagrams/db-routes.webp", width: 1925, height: 898, caption: "Routes: every stop with road, district and province.", alt: "Data dictionary table for routes with location, stop name, road, alley, sub-district, district, province and bus id." },
          { src: "/images/projects/tsb-go-plus/diagrams/db-problems.webp", width: 1924, height: 808, caption: "Problems: customer complaints with type, detail and time.", alt: "Data dictionary table for complaints with id, title type, detail, date and time, and bus id." },
          { src: "/images/projects/tsb-go-plus/diagrams/db-satisfaction.webp", width: 1925, height: 600, caption: "Satisfactions: a 1–5 score and comment per bus line.", alt: "Data dictionary table for satisfaction with id, score from 1 to 5, description and bus id." },
        ],
      },
      {
        id: "screens",
        title: "Screen designs",
        context: "Input and output design",
        layout: "screens",
        images: [
          { src: "/images/projects/tsb-go-plus/screens/01.webp", alt: "Search screen: pick a start point and destination, with nearby stops listed.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/02.webp", alt: "Map of every bus route around the user's location.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/03.webp", alt: "One route drawn on the map, with the next buses and minutes to arrival.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/04.webp", alt: "List of every stop on a route, in order.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/05.webp", alt: "Choose bus lines to be alerted when they are close.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/06.webp", alt: "Complaint form: choose the bus line, then a title and description.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/07.webp", alt: "Satisfaction score for a route, with stars and passenger comments.", width: 540, height: 1170 },
          { src: "/images/projects/tsb-go-plus/screens/08.webp", alt: "Satisfaction report with the average score and ratings by topic.", width: 540, height: 1170 },
        ],
      },
    ],
    deck: { title: "Presentation slides", context: "DSI108 · KMUTT", slides: tsbDeck, aspect: "1236 / 1749" },
    caseStudy: [
      { id: "problem", title: "Problem", body: "Bangkok buses carried about 118.8 million trips a year, yet the TSB Go Plus app scored only 1.7/5 on the App Store (467 ratings) and 2.2/5 on Google Play (606): unstable GPS, slow screens, wrong wallet balances, hard sign-up, no way to complain and no English." },
      { id: "contribution", title: "What I did", items: ["Grouped user reviews into seven problems and traced their causes with a fishbone diagram.", "Wrote functional requirements for five actors: passengers, staff, the app owner, the bus operator and Google Maps.", "Modelled the system: context diagram, function decomposition, level-0 data flow diagram and ER diagram.", "Designed the database tables for buses, routes, satisfaction scores and complaints.", "Mapped the screens in a dialogue chart and specified each input and output screen."] },
      { id: "solution", title: "The redesign", items: ["Live bus positions and arrival times, by route and by stop.", "Alerts when a chosen bus is close.", "A complaint channel that staff answer, with a report for the owner.", "Satisfaction ratings and a report to guide improvements."] },
    ],
  },
  {
    // Owner, 2026-12-14: DSI111 term project "Requisio" (was the "Office Supplies Process" BPMN entry). Folder DSI111/ (README, spec.md, bpmn/).
    // Process designed by her, AI helped draw the BPMN; she built the app from the brief. The real app is on the KMUTT server
    // (campus network / VPN only). Owner, 2026-12-16: put a working version in the portfolio → browser-only demo
    // (public/demos/requisio, same rules + screens, sample data in localStorage); screenshots taken from it.
    // DRAFT(owner-review): "AI-assisted" wording, statusNote.
    slug: "requisio",
    title: "Requisio: Office Supplies System",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 4,
    categories: ["Academic", "Process Modeling", "Web App"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    summary: "A working business-process web app for requesting and restocking office supplies: two BPMN 2.0 processes, three roles, automatic stock checks, manager approval and notifications.",
    statusNote: "Class project. The original runs on the KMUTT server; the live demo runs in your browser with sample data.",
    liveUrl: "https://thanchicha-portfolio.vercel.app/demos/requisio/",
    tags: ["BPMN 2.0", "Business Rules", "PHP", "MySQL", "AI-assisted build"],
    tier: 2,
    thumbnail: { src: "/images/projects/requisio/cover.webp", alt: "Requisio sign-in page: a white card with the app name and three demo roles to pick, employee, manager and inventory officer." },
    photoSets: [
      {
        id: "app",
        title: "The working app",
        context: "Screens",
        layout: "diagrams",
        images: [
          { src: "/images/projects/requisio/app-dashboard.webp", width: 1440, height: 820, caption: "Manager dashboard: requests waiting, stock levels against their low-stock line, and requests over the last 7 days.", alt: "Requisio dashboard with four number cards, a bar chart of stock per item and a line chart of requests per day." },
          { src: "/images/projects/requisio/app-request.webp", width: 1440, height: 700, caption: "An approved request: its BPMN path lights up and an “approved” stamp lands on it.", alt: "A requisition page with a BPMN map highlighting the approved path and a green approved stamp over the item list." },
          { src: "/images/projects/requisio/app-form.webp", width: 1440, height: 900, caption: "Employee request form: stock shown per item; asking for more than is in stock is flagged before sending.", alt: "Request form listing office supplies with current stock and plus/minus quantity steppers." },
        ],
      },
      {
        id: "bpmn",
        title: "The two processes",
        context: "BPMN 2.0",
        layout: "diagrams",
        images: [
          { src: "/images/projects/requisio/bpmn-1.webp", width: 1954, height: 1096, caption: "Process 1, requisition: two stock checks, manager approval, and parallel notifications.", alt: "BPMN: the employee submits, the system checks stock, the manager approves or rejects, the system checks stock again, deducts it and notifies the employee and the inventory officer." },
          { src: "/images/projects/requisio/bpmn-2.webp", width: 1949, height: 1042, caption: "Process 2, restocking: the officer enters purchased quantities and sees the updated stock.", alt: "BPMN: the inventory officer enters quantities, the system adds them to the stock balance, and the officer views the summary." },
        ],
      },
    ],
    caseStudy: [
      { id: "context", title: "Brief", body: "Model an office-supplies process in BPMN 2.0, then build a web app that runs it end to end for employees, a manager and an inventory officer." },
      { id: "contribution", title: "What I did", items: ["Designed both processes and their business rules, and drew them in BPMN 2.0 with AI help.", "Built the web app from the brief with AI-assisted coding: request, approve, prepare and restock screens.", "Demo log-in buttons switch between the three roles."] },
      { id: "how-it-works", title: "The rules", items: ["Stock is checked when the request is sent and again at approval, so two people cannot take the same last item.", "Out of stock or rejected: the employee is told why.", "Approved: stock is deducted and the employee and inventory officer are notified at the same time.", "Each request shows a live BPMN map of the path it took."] },
    ],
  },
  {
    // Owner, 2026-12-14: Algorithm and Web API class, team of 2; her part = the data the AI answers from (her commits:
    // dorms, clubs/startups/activities, gym + matching eval questions). liveUrl from the owner. TODO(owner): course code.
    slug: "tangmod",
    title: "Tangmod: KMUTT campus chatbot",
    where: "DSI122 Algorithm and Web API · KMUTT",
    kind: "Academic",
    academicRank: 3,
    categories: ["Academic", "AI", "Data"],
    role: "Knowledge base and AI answers",
    event: "DSI122 Algorithm and Web API · KMUTT",
    period: "October – November 2026",
    date: "2026-11",
    summary: "A chatbot web app for KMUTT Bangmod: ask about programs, fees, dorms or where a room is, and get a short answer with real data cards, sources and a campus map.",
    statusNote: "A two-person class project, live on the web. Not an official KMUTT channel.",
    tags: ["AI Chatbot", "Knowledge Base", "Data Collection", "Answer Testing", "Next.js"],
    tier: 2,
    liveUrl: "https://tangmod.vercel.app/",
    thumbnail: { src: "/images/projects/tangmod/cover.webp", alt: "Tangmod home screen: an orange ant mascot, the headline Ask Nong Mod anything about Bangmod, and upcoming dates from the academic calendar." },
    photoSets: [
      {
        id: "screens",
        title: "The app",
        context: "tangmod.vercel.app",
        images: [
          { src: "/images/projects/tangmod/dorm-answer.webp", width: 1440, height: 900, alt: "Chat answer about dorms near campus, with three source links marked unofficial.", position: "50% 0%" },
          { src: "/images/projects/tangmod/phone.webp", width: 780, height: 1688, alt: "Phone view: the answer lists the two on-campus dorms and their monthly price range, with map pins and a contact card.", tall: true, position: "50% 0%" },
          { src: "/images/projects/tangmod/map.webp", width: 1440, height: 900, alt: "Asking where room CB2301 is: the answer names the building and floor, and the campus map marks the building.", position: "50% 0%" },
        ],
      },
    ],
    caseStudy: [
      { id: "problem", title: "Problem", body: "Facts about KMUTT (fees, application rounds, dorms, which building a room is in) are spread across many websites and student group chats." },
      { id: "solution", title: "Solution", items: ["Ask in Thai, get a short answer with cards of real data and a link to every source.", "Each source is marked official or unofficial.", "Questions about a place open the campus map and point to the building.", "Works without logging in; log in with Google to keep chat history."] },
      { id: "how-it-works", title: "How it works", body: "The app finds the right pieces in our knowledge base, then the AI writes the answer only from them. If no AI service answers, it still shows the data cards." },
      { id: "contribution", title: "My part", body: "I fed the AI the knowledge it answers from:", items: ["On-campus dorms: rules, rates and Q&A from the KMUTT dorm website.", "Off-campus dorms: three rounds of the student dorm-hunting group chat, split by area, plus contact channels and a Google Maps link for each dorm.", "Student startups, clubs and the activity fair from student union posts; the gym from the KMUTT website.", "Test questions for each topic, run against the live chat, so a new fact never breaks an old answer."] },
      { id: "outcomes", title: "Results", items: ["Test set on 30 Oct 2026: 115 of 117 questions answered correctly (98.3%), including 30 real questions from a student group chat.", "Median answer time 5.2 seconds."] },
    ],
  },
  {
    // Owner, 2026-12-14: "Focus Room" PDF, DSI109 UX/UI. TODO(owner): her part, period.
    slug: "focus-room",
    title: "Focus Room",
    where: "DSI109 User Interface and User Experience · KMUTT",
    kind: "Academic",
    academicRank: 8,
    categories: ["Academic", "UX/UI"],
    event: "DSI109 User Interface and User Experience · KMUTT",
    summary: "A web app that helps KMUTT students learn well wherever they sit in class, built from surveys, observation and interviews, and tested with 10 users.",
    statusNote: "A class project. The screens are a Figma prototype.",
    tags: ["User Research", "User Journey", "User Flow", "Wireframing", "Usability Testing"],
    tier: 2,
    thumbnail: { src: "/images/projects/focus-room/cover.webp", alt: "Solution slide: the Focus Room logo next to a laptop showing the app." },
    deck: { title: "Presentation slides", context: "DSI109 · KMUTT", slides: focusRoomDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Does where students sit in class affect how well they learn? We studied two groups: students who sit at the back, and everyone else." },
      { id: "research", title: "Research", items: ["A survey to see where most students sit and why.", "Observation of real behaviour in class.", "Interviews to understand how they decide and how they feel.", "A user journey from arriving at the building to sitting in class."] },
      { id: "insights", title: "Findings", items: ["Back-row students want a safe space away from the teacher's eye, but can't see the slides well and lose focus; they photograph slides instead.", "Front-row students want to see clearly and stay alert, but feel the teacher's expectations and get annoyed by noise from the back."] },
      { id: "solution", title: "Solution", body: "Focus Room, a web app for each class:", items: ["An AI chatbot that summarises class files and makes quizzes.", "Ask questions and give feedback to the teacher, anonymously.", "Remind a noisy classmate to be quiet, anonymously."] },
      { id: "outcomes", title: "Usability test", body: "10 users, 3 tasks:", items: ["Open a class file: 100% success, but 49.2% misclicks and 58 s on average.", "Generate a quiz: 80% success, 20% gave up, 58.9% misclicks.", "Remind a noisy classmate: 100% success in 24 s, but 61.4% misclicks.", "Next step: clearer buttons and a simpler quiz flow."] },
    ],
  },
  {
    // Owner, 2026-12-14: "Sticker Line" PDF, closure report. Role from the member slide. TODO(owner): period (19 Feb – 10 May, which year?), course code.
    slug: "sit-sticker-line",
    title: "SIT Sticker Line",
    where: "Project Management · KMUTT",
    kind: "Academic",
    academicRank: 9,
    categories: ["Academic", "Project Management"],
    role: "Concept Development Lead",
    event: "Project Management · KMUTT",
    summary: "A 12-week project to make a LINE sticker set for SIT students: research, a mascot, 24 stickers, a test with 50 students, and submission to LINE.",
    statusNote: "Closed early at the end of the class; LINE approval was still pending.",
    tags: ["Project Management", "Gantt Chart", "User Testing", "Market Validation", "Retrospective"],
    tier: 2,
    thumbnail: { src: "/images/projects/sticker-line/cover.webp", alt: "Slide titled New design prototype with a grid of pink brain-character stickers." },
    deck: { title: "Presentation slides", context: "Project Management · KMUTT", slides: stickerLineDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "A LINE sticker set that turns SIT student life (burning projects, deadlines, the voice in your head) into jokes, to help students, seniors and teachers connect. The mascot is a little brain, “Nong Samong”." },
      { id: "approach", title: "How we ran it", items: ["Scope in 5 parts: research, mascot, 24 stickers, user testing, submission to LINE.", "A 12-week Gantt chart, updated as stickers were rejected and redesigned.", "Short regular meetings, team norms, and a planning and approval step."] },
      { id: "contribution", title: "My part", body: "Concept Development Lead." },
      { id: "outcomes", title: "Test results", body: "Online, scenario-based test with 50 SIT students:", items: ["Clarity 4.5 / 5 and memorability 4.75 / 5 for the top stickers.", "87.5% would use them to cheer friends on.", "At 50 coins (about 35 baht), 75% would buy now and 18.8% would buy after fixes."] },
      { id: "learnings", title: "Lessons learned", items: ["Read LINE's sticker rules in detail from the start.", "Allow more time for approval and keep backup designs.", "We sent the 16 of 24 stickers least likely to be rejected."] },
    ],
  },
  {
    // Owner, 2026-12-14: HTTPS pitch deck, final round. Role from the team slide. Dates from the owner's photos: Krungsri site visit 17 Sep 2026, certificate 9 Oct 2026. TODO(owner): which parts were hers.
    slug: "https-trust-provenance",
    title: "Trust Provenance",
    where: "National ITMX Fintech Bootcamp 2026 · Final round",
    kind: "Hackathon",
    categories: ["Hackathon", "Fintech"],
    role: "Financial Strategy & Main Pitcher",
    achievement: "Top 15 out of 122 teams", // owner, 2026-12-14
    event: "National ITMX Fintech Bootcamp 2026",
    period: "September – October 2026",
    date: "2026-10",
    summary: "A fraud-prevention layer for Thai banks that spots investment scams by how trust is built across transfers, before the big transfer happens.",
    statusNote: "A competition concept. Costs and revenue are planning estimates.",
    tags: ["Fintech", "Fraud Prevention", "Business Model", "Financial Model"],
    tier: 2,
    thumbnail: { src: "/images/projects/https-trust/team.webp", alt: "Our team with our mentor in front of the Fintech Bootcamp 2026 backdrop.", position: "50% 35%" },
    photoSets: [
      {
        id: "event",
        title: "At the bootcamp",
        context: "National ITMX Fintech Bootcamp 2026",
        // Owner, 2026-12-14: one team photo only (it is the cover, so it is not repeated here), no registration photo.
        // Owner, 2026-12-15: certificate sits in this row (its own centred set looked out of place).
        images: [
          { src: "/images/projects/https-trust/workshop.webp", width: 1566, height: 1044, alt: "A bootcamp workshop: two speakers with microphones and rows of participants at long tables." },
          { src: "/images/projects/https-trust/site-visit.webp", width: 1108, height: 1477, alt: "Participants in bootcamp T-shirts facing a big screen that reads Welcome to Krungsri, site visit." },
          { src: "/images/projects/https-trust/certificate.webp", width: 1522, height: 1076, alt: "Certificate of participation in NITMX Fintech Bootcamp 2026: Unlocking the Future of Fintech, team HTTPS, dated 9 October 2026." },
        ],
      },
    ],
    deck: { title: "Presentation slides", context: "National ITMX Fintech Bootcamp 2026", slides: httpsDeck, startSlide: 5 },
    caseStudy: [
      { id: "problem", title: "Problem", body: "Online investment scams cost Thais ฿17,935 million in under 3 years. In 191 reported cases we studied, victims first send small amounts, get small “profits”, and then send much more; banks only see each transfer on its own." },
      { id: "solution", title: "Solution", items: ["Trust Provenance looks at how trust between two accounts was built, not just one risky transfer.", "Warns the customer when they receive “bait” money.", "A 30-second pause to think before a large transfer, without blocking the payment system.", "Suspicious accounts are reported to the central fraud registry."] },
      { id: "business", title: "Business model", items: ["B2B subscription for banks through the national payment network: ฿50,000–500,000 a month by bank size.", "About ฿0.0016 per transaction.", "Planned rollout to 20 banks; break-even in about 3.3 years."] },
      { id: "contribution", title: "My part", body: "I was the team's main pitcher. As Financial Strategy, I also built the team's 60-month financial model in Excel (11 sheets):", items: ["Bottom-up costs: staffing plan by role, infrastructure and roadmap; ฿70.1M expected cost plus a ฿6.36M reserve.", "Revenue from tiered bank pricing: 5 large, 5 medium and 10 small banks = ฿4M a month by month 60.", "Monthly cash flow with a 2-month collection lag: billing break-even in month 40, cash break-even in month 44.", "Three scenarios: 5-year billing of ฿80.1M (downside), ฿118.2M (base) and ฿130.2M (upside).", "A source register and 15 automatic checks so every total reconciles."] },
    ],
  },
  {
    // Owner, 2026-12-14: Starbucks Goal 1 + Goal 2 PDFs, DSI121/INT540 term assignment. TODO(owner): her part, period.
    slug: "starbucks-senior-app-adoption",
    title: "Starbucks: Customers 55+",
    where: "DSI121 / INT540 · KMUTT",
    kind: "Academic",
    academicRank: 6,
    categories: ["Academic", "Data Analytics"],
    event: "DSI121 / INT540 term assignment · KMUTT",
    summary: "A data project on 100,000 Starbucks orders: customers aged 55+ rarely order through the app, so we designed a service change, staff training and a model that picks which orders to invite, then tested the plan with statistics and simulation.",
    statusNote: "A class project on a public sample dataset. Results are estimates from the data, not a real rollout.",
    tags: ["Data Analysis", "Hypothesis Testing", "Classification", "Regression", "Monte Carlo", "Balanced Scorecard"],
    tier: 2,
    thumbnail: { src: "/images/projects/starbucks/cover.webp", alt: "Slide titled Exploratory data analysis: 100,000 orders, 14,988 unique customers, 20 columns." },
    deck: { title: "Presentation slides", context: "DSI121 / INT540 · KMUTT", slides: starbucksDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Dataset: 100,000 Starbucks orders from 14,988 customers (2024–2025). App orders spend $18.08 on average, about 45% more than other channels, but customers aged 55+ use the app for only about 10% of their orders, against 55% for ages 18–34." },
      { id: "solution", title: "Plan", items: ["Use the ~3-minute wait for a drink to invite customers to try the app.", "Two staff training modules for helping customers sign up.", "A model that scores each order so staff know whom to invite first."] },
      { id: "how-it-works", title: "Analysis", items: ["Hypothesis tests: for 55+, app orders spend $18.18 vs $12.50 and score higher on satisfaction (p < 0.001).", "Classification: logistic regression picked, AUC 0.72.", "Regression: the app itself adds about $2.19 per order (R² = 0.96).", "Monte Carlo, 10,000 runs: app share for 55+ rises from 9.6% to about 13.8%."] },
      { id: "outcomes", title: "What the numbers say", body: "No simulated run reached the 30% scorecard target, and the 3-year NPV is positive but thin (about $414, worst case −$164). So we recommended a 12-month pilot before a full rollout." },
    ],
  },
  {
    // Owner, 2026-12-14: Noodle+ PDF (same group). TODO(owner): course, her part, period.
    slug: "noodle-plus",
    title: "Noodle+ Vending Machine",
    where: "Financial Management · KMUTT",
    kind: "Academic",
    academicRank: 7,
    categories: ["Academic", "Financial Management"],
    summary: "A business plan for instant-noodle vending machines at KMUTT: pick your noodles and toppings, pay by QR, and get a hot bowl in about 3 minutes, with a full 5-year financial model.",
    statusNote: "A class business plan. All figures are projections.",
    tags: ["Business Plan", "Market Sizing", "Financial Model", "WACC", "NPV & IRR", "Break-even"],
    tier: 2,
    thumbnail: { src: "/images/projects/noodle-plus/cover.webp", alt: "Noodle+ title slide: a red vending machine next to a bowl of noodles with egg and shrimp." },
    deck: { title: "Presentation slides", context: "KMUTT", slides: noodleDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "A meal for 50–60 baht sits between a pack of instant noodles and a plate of rice. Noodle+ fills that gap for KMUTT students and staff with sets at 45 and 59 baht." },
      { id: "business", title: "Business plan", items: ["Start with 5 machines on campus, add 5 a year to 25 by year 5.", "Market sized as TAM, SAM and SOM.", "Toppings and ingredients sourced from Makro."] },
      { id: "how-it-works", title: "Financial model", items: ["Start-up investment of 2.29 million baht.", "WACC 10.62%; NPV positive and IRR above WACC in the base case.", "Break-even at 14.4 bowls per machine a day; each machine pays back in 2.8 years.", "Sensitivity, scenarios and a risk plan."] },
      { id: "outcomes", title: "Conclusion", body: "Worth investing in the base case, as long as each machine sells more than 21 bowls a day." },
    ],
  },
  {
    // Owner, 2026-12-14: DSI107 road-accident statistics PDF. TODO(owner): her part, period.
    slug: "new-year-road-accidents",
    title: "New Year Road Accident Statistics",
    where: "DSI107 Statistics for Digital Business · KMUTT",
    kind: "Academic",
    academicRank: 10,
    categories: ["Academic", "Statistics"],
    event: "DSI107 Statistics for Digital Business · KMUTT",
    summary: "Did road accidents in Thailand's seven dangerous days of New Year change between 2023 and 2024? We tested it with t-tests and looked at the five-year trend with regression.",
    tags: ["Statistics", "Hypothesis Testing", "t-test", "Regression", "Data Visualisation"],
    tier: 2,
    thumbnail: { src: "/images/projects/road-accidents/cover.webp", alt: "Slide with bar charts of New Year road accidents by region in 2023." },
    deck: { title: "Presentation slides", context: "DSI107 · KMUTT", slides: roadAccDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Injuries and deaths in the seven days of New Year fell from 2,754 in 2023 to 2,591 in 2024. Drunk driving caused 23.16% of accidents. Data from the Department of Disaster Prevention and Mitigation." },
      { id: "approach", title: "Method", items: ["Descriptive statistics: mean, median and SD per day, by year.", "Maps and charts by region.", "Two-sample t-tests at α = 0.05 for accidents, injuries and deaths.", "Linear regression on five years of data (2020–2024)."] },
      { id: "insights", title: "Findings", items: ["No significant difference between 2023 and 2024 (t = 2.005, 1.473 and 1.003).", "But the five-year trend shows steady improvement since 2023, with 2024 the lowest risk."] },
    ],
  },
  {
    // Owner, 2026-12-14: Algorithm and Web API class. Repo coffee-shop-dashboard (commits 20 Nov 2026, all hers).
    // Its Vercel link and Supabase project are gone, so screenshots were made locally from her SQL (same mock-data generator).
    // Owner, 2026-12-14: solo, DSI122. TODO(owner): a live link if she redeploys.
    slug: "cafe-sales-dashboard",
    title: "Café Sales Dashboard",
    where: "DSI122 Algorithm and Web API · KMUTT",
    kind: "Academic",
    academicRank: 13,
    categories: ["Academic", "Data Analytics"],
    event: "DSI122 Algorithm and Web API · KMUTT",
    role: "Individual assignment",
    period: "November 2026",
    date: "2026-11",
    summary: "A one-page sales dashboard for a café and bakery: revenue, orders, customers, daily sales, top products and recent orders, read live from a Supabase (PostgreSQL) database.",
    statusNote: "An individual class assignment. The figures come from the course's mock data.",
    tags: ["SQL", "PostgreSQL", "Supabase", "Next.js", "Dashboard Design"],
    tier: 2,
    thumbnail: { src: "/images/projects/cafe-dashboard/cover.webp", alt: "Dark café dashboard: total revenue, orders and customers, a daily sales line chart, top 5 products and recent orders, next to a photo of coffee." },
    photoSets: [
      {
        id: "screens",
        title: "Desktop and phone",
        context: "Mock data from the assignment",
        images: [
          { src: "/images/projects/cafe-dashboard/desktop.webp", width: 1440, height: 900, alt: "Desktop view of the whole dashboard on one screen.", span: "feature" },
          { src: "/images/projects/cafe-dashboard/phone-overview.webp", width: 780, height: 1688, alt: "Phone view: the café name, then cards for revenue, orders and customers.", span: "tall", position: "50% 0%" },
          { src: "/images/projects/cafe-dashboard/phone-products.webp", width: 780, height: 1688, alt: "Phone view: top 5 products with bars, then the latest orders with paid or pending status.", span: "tall", position: "50% 0%" },
        ],
      },
    ],
    caseStudy: [
      { id: "context", title: "Brief", body: "Turn a café's raw sales tables (about 500 customers, 37 products, 8,000 orders and 20,000 order lines) into one page an owner can read at a glance." },
      { id: "how-it-works", title: "How it works", items: ["Four SQL views do the maths in the database: summary, daily sales, top 5 products and the 10 latest orders.", "Revenue counts only paid orders; future-dated orders are left out.", "The public key can read only the views, not the raw tables (row-level security).", "Next.js reads the views and draws the cards, chart and lists."] },
    ],
  },
  {
    // Owner, 2026-12-14: DSI111 lab "Basic Software Development with Claude", scenario Vacation Leave Request. Folder leave_request_app/.
    // Real app on the KMUTT server (campus network / VPN only). Owner, 2026-12-16: working version in the portfolio →
    // browser-only demo (public/demos/getaway, same rules + screens, sample data); cover + screens taken from it.
    // DRAFT(owner-review): statusNote, captions.
    slug: "getaway-leave-app",
    title: "Getaway: Leave Request App",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 14,
    categories: ["Academic", "Web App"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    summary: "A lab where I built a vacation-leave web app with Claude, following the BPMN and ER diagram from the slides: request leave, auto-reject when days run out, manager approval and a team calendar.",
    statusNote: "Class lab. The original runs on the KMUTT server; the live demo runs in your browser with sample data.",
    liveUrl: "https://thanchicha-portfolio.vercel.app/demos/getaway/",
    tags: ["AI-assisted build", "BPMN", "ER Diagram", "PHP", "MySQL"],
    tier: 2,
    thumbnail: { src: "/images/projects/getaway-leave-app/cover.webp", width: 1440, height: 900, alt: "Getaway sign-in page: a plain white log-in card styled as a boarding pass, with demo buttons for each role." },
    photoSets: [
      {
        id: "app",
        title: "The working app",
        context: "Screens",
        layout: "diagrams",
        images: [
          { src: "/images/projects/getaway-leave-app/app-home.webp", width: 1440, height: 860, caption: "Employee home: a ring of leave days left (pending days in a lighter shade), and each request shown as a boarding pass.", alt: "Getaway home with a ring showing 7 days left and two boarding-pass style leave requests." },
          { src: "/images/projects/getaway-leave-app/app-leave.webp", width: 1440, height: 880, caption: "An approved request: the BPMN from the slides lights up along the path it took.", alt: "A leave request page with an approved stamp, a BPMN map highlighting the approval path and the days-left ring." },
          { src: "/images/projects/getaway-leave-app/app-manager.webp", width: 1440, height: 880, caption: "Manager home: requests waiting and a team calendar of who is away.", alt: "Manager page with three number cards, two pending leave passes and a month calendar with team members' leave." },
        ],
      },
    ],
    caseStudy: [
      { id: "context", title: "Brief", body: "Build the leave-request process from the slides as a working web app, with three tables from the given ER diagram: employee, leave request and leave register." },
      { id: "how-it-works", title: "How it works", items: ["Not enough days left: the request is rejected automatically.", "Otherwise it goes to the manager, who approves or rejects with a reason.", "Approval deducts the days and creates a leave record with a payroll code.", "Only weekdays count; a drag-to-select calendar shows the days left as you choose."] },
    ],
  },
  {
    // Owner, 2026-12-14: split from one Digital Art project; solo, Aug–Nov 2025. Source: her Design Rationale PDF. TODO(owner): course code.
    slug: "stem-graduates-dashboard",
    title: "STEM Graduates Dashboard",
    where: "Digital Art · KMUTT",
    kind: "Academic",
    academicRank: 15,
    categories: ["Academic", "Data Visualization"],
    event: "Digital Art · KMUTT",
    role: "Individual assignment",
    period: "August – November 2025",
    date: "2025-11",
    summary: "A Looker Studio infographic dashboard on Thai graduates: how STEM compares with non-STEM, the most popular fields, and the split by type of university.",
    statusNote: "Individual class assignment.",
    tags: ["Looker Studio", "Data Visualization", "Dashboard Design"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-art/stem-dashboard.webp", alt: "Dashboard: a donut of 48.1% STEM and 51.9% non-STEM, a sorted bar chart of the top 5 fields, and a column chart by type of university." },
    caseStudy: [
      { id: "context", title: "Context", body: "For policy makers, universities and students who want to see how many graduates come from STEM versus other fields." },
      { id: "approach", title: "Design choices", items: ["Blue for STEM (technology) and grey for non-STEM, so the groups never mix.", "Donut for the overall split; horizontal bars, largest first, for the top 5 fields; columns to compare university types.", "A drop-down to filter by faculty.", "The story goes from overview, to fields, to types of university."] },
      { id: "insights", title: "What it shows", items: ["48.1% STEM and 51.9% non-STEM.", "Journalism and information is the most common field."] },
    ],
  },
  {
    // Owner, 2026-12-14: split from one Digital Art project; solo, Aug–Nov 2025. Source: her Reflection PDF. TODO(owner): course code.
    slug: "natural-sites-dashboard",
    title: "Thailand Natural Sites Dashboard",
    where: "Digital Art · KMUTT",
    kind: "Academic",
    academicRank: 16,
    categories: ["Academic", "Data Visualization"],
    event: "Digital Art · KMUTT",
    role: "Individual assignment",
    period: "August – November 2025",
    date: "2025-11",
    summary: "A Looker Studio dashboard of 652 natural sites in 70 provinces, linked to Google Sheets, where clicking one chart filters the others.",
    statusNote: "Individual class assignment.",
    tags: ["Looker Studio", "Google Sheets", "Cross-filtering", "Data Visualization"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-art/nature-dashboard.webp", alt: "Dashboard: 652 sites in 70 provinces, a stacked bar chart by type and region, a donut by region, a bubble map and a table of provinces." },
    caseStudy: [
      { id: "context", title: "Context", body: "A dashboard to explore Thailand's natural sites by type, region and province." },
      { id: "how-it-works", title: "How it works", items: ["Stacked bars by type and region, a donut by region, a map and a province table.", "Clicking a chart filters the rest: picking waterfalls shows most of them are marked worth conserving.", "Data lives in Google Sheets; new rows appear after Refresh data, not instantly."] },
      { id: "learnings", title: "Next steps", items: ["A region filter to compare regions.", "A scorecard for the share of sites worth conserving."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; "Story Board Using AI" assignment. Persona photo + storyboard frames use AI-generated people, so only the journey map is shown.
    slug: "ujm-healthy-food-app",
    title: "Journey Map: Healthy Food",
    where: "Digital Art · KMUTT",
    kind: "Academic",
    academicRank: 22,
    categories: ["Academic", "UX Research"],
    event: "Digital Art · KMUTT",
    role: "Individual assignment",
    period: "August – November 2025",
    date: "2025-11",
    summary: "A persona and user journey map for a young office worker ordering healthy lunch through an app, with a storyboard made with AI.",
    statusNote: "Individual class assignment.",
    tags: ["Persona", "User Journey Map", "Storyboard", "Generative AI"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-art/deck/01.webp", alt: "User journey map with five phases (awareness, consideration, action, service, loyalty) and rows for actions, thoughts, emotions and pain points." },
    caseStudy: [
      { id: "context", title: "Persona", body: "A 22-year-old in her first office job who cares about health, has no time to go out for lunch, and finds few clean-food shops nearby." },
      { id: "insights", title: "Pain points", items: ["Not sure the food is really good after seeing an ad.", "Menus lack detail, so choosing is hard.", "Discounts are hard to find.", "No real-time delivery time."] },
      { id: "approach", title: "How I made it", body: "Journey map in five phases, then an AI-generated storyboard, one frame per phase." },
    ],
  },
  {
    // Owner, 2026-12-14: split; "Draw UJM from BPMN" assignment. Storyboard frames (AI-generated people) left out.
    slug: "ujm-travel-booking",
    title: "Journey Map: Trip Booking",
    where: "Digital Art · KMUTT",
    kind: "Academic",
    academicRank: 21,
    categories: ["Academic", "UX Research"],
    event: "Digital Art · KMUTT",
    role: "Individual assignment",
    period: "August – November 2025",
    date: "2025-11",
    summary: "A user journey map drawn from a BPMN process: booking a hotel or flight online, failing to pay without a credit card, and solving it with a TrueWallet virtual card.",
    statusNote: "Individual class assignment.",
    tags: ["User Journey Map", "BPMN", "Payments", "Storyboard"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-art/deck/02.webp", alt: "User journey map from awareness to action for booking travel in an online travel app." },
    deck: { title: "Presentation slides", context: "Digital Art · KMUTT", slides: ujmTravelDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Turn a BPMN process into the user's view: what they do, think and feel at each step." },
      { id: "insights", title: "Key moment", items: ["Payment fails because the user has no credit card: worry and confusion.", "She creates a virtual card in TrueWallet, pays, confirms by OTP and the booking goes through: relief."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; "Draw User Journey Map with AI" assignment. Storyboard frames (AI-generated people) left out.
    slug: "ujm-fruit-market",
    title: "Journey Map: Fruit Market",
    where: "Digital Art · KMUTT",
    kind: "Academic",
    academicRank: 23,
    categories: ["Academic", "UX Research"],
    event: "Digital Art · KMUTT",
    role: "Individual assignment",
    period: "August – November 2025",
    date: "2025-11",
    summary: "A user journey map made with AI for an office worker who walks to a nearby market to buy pineapple, including the movement steps in and out of the building.",
    statusNote: "Individual class assignment.",
    tags: ["User Journey Map", "Generative AI", "Service Design"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-art/deck/04.webp", alt: "User journey map with awareness, movement and consideration phases for buying fruit at a market." },
    deck: { title: "Presentation slides", context: "Digital Art · KMUTT", slides: ujmMarketDeck },
    caseStudy: [
      { id: "context", title: "Context", body: "Map a small everyday trip end to end, adding movement phases between the usual awareness, action, service and loyalty." },
      { id: "insights", title: "Pain points", items: ["A slow or busy lift.", "Heat and crowded pavements on the way.", "A long queue, or the last pineapple gone.", "Confusion about price or amount."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; "Process improvement" assignment (draw.io).
    slug: "water-order-bpmn",
    title: "Water Delivery Process",
    where: "Digital Art · KMUTT",
    kind: "Academic",
    academicRank: 25,
    categories: ["Academic", "Process Modeling"],
    event: "Digital Art · KMUTT",
    role: "Individual assignment",
    period: "August – November 2025",
    date: "2025-11",
    summary: "A BPMN model of how a drinking-water company takes and delivers an order, across the customer, customer service and the logistics team.",
    statusNote: "Individual class assignment.",
    tags: ["BPMN", "Process Modeling", "draw.io"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-art/bpmn.webp", alt: "BPMN diagram with lanes for customer, customer service, manager and worker." },
    photoSets: [
      { id: "diagram", title: "The diagram", context: "BPMN · draw.io", layout: "print", images: [{ src: "/images/projects/digital-art/bpmn.webp", alt: "A customer places an order; customer service checks the account and forwards it; a manager arranges delivery; a worker delivers the water." }] },
    ],
    caseStudy: [
      { id: "how-it-works", title: "The process", items: ["The customer places an order.", "Customer service checks the customer exists, or creates an account, then forwards the order.", "A manager arranges delivery and a worker delivers; the purchase order moves from created to completed."] },
    ],
  },
  {
    // Owner, 2026-12-14: split from one DSI111 project. Built with her own agent skill (SKILL.md) on Thai rubber open data.
   
    slug: "rubber-data-ai-pipeline",
    title: "Rubber Data AI Pipeline",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 12,
    categories: ["Academic", "Data Analytics", "AI"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    summary: "I wrote instructions for an AI agent to profile, clean, analyse and chart any dataset, then ran them on Thai rubber data to get an executive dashboard and business insights.",
    statusNote: "Class assignment.",
    tags: ["AI Agent", "Data Cleaning", "KPIs", "Chart.js", "Data Analytics"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-transformation/cover.webp", alt: "Dark dashboard titled Rubber industry executive dashboard, with a production trend line and a bar chart of prices by product form." },
    photoSets: [
      { id: "dashboard", title: "The dashboard", context: "Made by the AI pipeline", layout: "print", images: [{ src: "/images/projects/digital-transformation/rubber-dashboard.webp", alt: "Rubber industry dashboard: annual production from 1988 to 2024, average prices of three product forms, and the top 5 provinces by planted area." }] },
    ],
    caseStudy: [
      { id: "how-it-works", title: "The pipeline", items: ["Profile: find encodings, data types, missing values and duplicate files.", "Clean: fix encodings, merge split files, remove duplicates.", "Analyse: at least 3 KPIs, with what they mean for the business.", "Visualise: a standalone dashboard with the KPIs built in."] },
      { id: "insights", title: "What the data showed", items: ["Production grew about six times from 1988 to a peak of 4.92 million in 2018, then levelled off around 4.8 million.", "Unsmoked sheet sells at 65.33 baht/kg, more than double cup lump at 29.79, so local processing adds value.", "Planted area is concentrated in the South; Surat Thani and Songkhla lead."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; her own case study answer (name + ID header covered on every page). 
    slug: "thailand-post-transformation",
    title: "Thailand Post Transformation",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 17,
    categories: ["Academic", "Business Case Study"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    role: "Individual assignment",
    summary: "A case study of how e-commerce disrupted Thailand Post, where its transformation stands, and two new initiatives I proposed.",
    statusNote: "Individual class assignment.",
    tags: ["Digital Transformation", "BCG Framework", "Strategy"],
    tier: 2,
    thumbnail: { src: "/images/projects/thailand-post-transformation/cover.webp", alt: "An illustrated Thailand Post office with parcels, an online-shopping phone, a delivery truck and a postal worker helping an older woman." }, // owner-supplied cover (AI-generated by the owner), 2026-12-14
    deck: { title: "Presentation slides", context: "DSI111 · KMUTT", slides: thaiPostDeck, aspect: "1236 / 1600" },
    caseStudy: [
      { id: "problem", title: "Disruption", body: "Parcels from online shopping overwhelmed a business built on letters and stamps, while fast private couriers set new expectations." },
      { id: "solution", title: "My two initiatives", items: ["Hyper-local predictive logistics hub: use delivery data to forecast demand and stock goods near customers for same-day delivery.", "PostCare: a health and elderly-care service built on the post office's reach and trust."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; report written with a classmate (names and IDs only on the cover, which is left out). 
    slug: "blockbuster-vs-netflix",
    title: "Blockbuster vs Netflix",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 18,
    categories: ["Academic", "Business Case Study"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    role: "Co-author (team of 2)",
    summary: "A report on why Blockbuster fell and Netflix won: the four waves of disruption, eight attempts to adapt, five root causes of failure, and lessons for digital transformation.",
    statusNote: "Class report written with a classmate.",
    tags: ["Technology Disruption", "Business Model Canvas", "Strategy"],
    tier: 2,
    thumbnail: { src: "/images/projects/blockbuster-vs-netflix/cover.webp", alt: "A split scene: a closed Blockbuster store with DVDs and a falling chart on one side, a TV and phone showing Netflix with a rising chart on the other." }, // owner-supplied cover (AI-generated by the owner), 2026-12-14
    deck: { title: "Presentation slides", context: "DSI111 · KMUTT", slides: netflixDeck, aspect: "1236 / 1600" },
    caseStudy: [
      { id: "research", title: "What we analysed", items: ["Four waves: DVD, subscription by mail, streaming, then data, AI and cloud.", "Business model canvases for each company over time.", "Blockbuster's eight attempts to adapt and five root causes of failure, such as heavy debt.", "Ten lessons and a risk outlook for Netflix."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; her own report (name + ID line on page 1 covered). 
    slug: "ai-agriculture-report",
    title: "AI in Agriculture Report",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 19,
    categories: ["Academic", "Business Case Study", "AI"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    role: "Individual assignment",
    summary: "A research report on how AI agents could change the farm value chain: where AI pays off, RAG vs fine-tuning, the data needed, risks, and the economics.",
    statusNote: "Individual class report.",
    tags: ["AI Strategy", "RAG", "Agri-Tech", "ROI"],
    tier: 2,
    thumbnail: { src: "/images/projects/ai-agriculture-report/cover.webp", alt: "A farmer with a tablet in a crop field, with a drone, a tractor and an AI sense-decide-act loop drawn above the field." }, // owner-supplied cover (AI-generated by the owner), 2026-12-14
    deck: { title: "Presentation slides", context: "DSI111 · KMUTT", slides: harvestDeck, aspect: "1236 / 1600" },
    caseStudy: [
      { id: "research", title: "What it covers", items: ["Why only about 26% of companies get scalable returns from AI.", "A sense-decide-act agent for farms, with people approving key steps.", "RAG with prompts vs fine-tuning, and the farm data each needs.", "KPIs such as 20–40% lower input costs from precise spraying and watering."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; her own report (cover with name + ID left out). 
    slug: "tech-trends-2026-report",
    title: "2026 Tech Trends Report",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 20,
    categories: ["Academic", "Business Case Study"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    role: "Individual assignment",
    summary: "Three case studies on 2026 tech trends: preemptive cybersecurity in healthcare, content provenance for brands, and keeping data under the right jurisdiction.",
    statusNote: "Individual class report.",
    tags: ["Tech Trends", "Cybersecurity", "Digital Provenance", "Data Sovereignty"],
    tier: 2,
    deck: { title: "Presentation slides", context: "DSI111 · KMUTT", slides: vanguardDeck, aspect: "1236 / 1600" },
    caseStudy: [
      { id: "research", title: "Case studies", items: ["Preemptive cybersecurity in healthcare (eSentire, Tenable).", "Digital provenance for brand content (Adobe Content Authenticity).", "Geopatriation and data sovereignty (Airbus, Gaia-X)."] },
    ],
  },
  {
    // Owner, 2026-12-14: split; file named with her student number suffix. 
    slug: "buildit-rental-bpmn",
    title: "BuildIT Rental Process",
    where: "DSI111 Digital Transformation · KMUTT",
    kind: "Academic",
    academicRank: 24,
    categories: ["Academic", "Process Modeling"],
    event: "DSI111 Digital Transformation · KMUTT",
    period: "September – November 2026",
    date: "2026-11",
    summary: "A BPMN model of BuildIT's procure-to-pay process for renting equipment, from a site engineer's request to paying the supplier.",
    statusNote: "Class assignment.",
    tags: ["BPMN", "Procure-to-Pay", "Process Modeling"],
    tier: 2,
    thumbnail: { src: "/images/projects/digital-transformation/deck/01.webp", alt: "BPMN diagram with lanes for site engineer, depot clerk, works engineer, finance and supplier." },
    photoSets: [
      { id: "diagram", title: "The diagram", context: "BPMN 2.0", layout: "print", images: [{ src: "/images/projects/digital-transformation/deck/01.webp", alt: "BuildIT equipment rental process in BPMN, with availability checks, approval, purchase order, delivery, inspection and payment." }] },
    ],
    caseStudy: [
      { id: "how-it-works", title: "The process", items: ["Five lanes: site engineer, depot clerk, works engineer, finance and supplier.", "Decision points: is the equipment available, is the request approved, is the delivery accepted.", "Ends when finance pays the invoice after the clerk checks it against the purchase order."] },
    ],
  },
  {
    // Owner, 2026-12-14: "Transportation" PDF (Group.Barbie 2026), English. TODO(owner): course, her part, month.
    slug: "skybus-bangkok-2100",
    title: "SKYBUS: Transport for Bangkok in 2100",
    where: "Future city concept · KMUTT",
    kind: "Academic",
    academicRank: 26,
    categories: ["Academic", "Future Concept"],
    period: "2026",
    date: "2026",
    summary: "If Bangkok floods for good, who can still travel? A future transport concept for 2100: a hanging bus line linked to boat piers and skywalks, so everyone can still reach a hospital or work.",
    tags: ["Future Scenario", "Inclusive Design", "Feasibility", "Stakeholder Analysis", "English Pitching"],
    tier: 2,
    thumbnail: { src: "/images/projects/skybus/cover.webp", alt: "Slide introducing SKYBUS, a hanging bus line above a flooded Bangkok street." },
    deck: { title: "Presentation slides", context: "KMUTT", slides: skybusDeck },
    caseStudy: [
      { id: "problem", title: "Problem", body: "Bangkok is sinking, the sea is rising and big floods keep coming. In 2100 the city may be divided: people who can afford high, dry homes and cars, and people who cannot, including older adults and people with disabilities." },
      { id: "solution", title: "Solution", body: "SKYBUS, inspired by Germany's hanging railway, on three levels:", items: ["Level 1: community boat piers.", "Level 2: SKYBUS stations with suspended buses.", "Level 3: skywalks for people on foot."] },
      { id: "go-to-market", title: "From concept to plan", items: ["Pilot in Nong Chok, a large district hit by floods.", "Cost estimate of 6,760–7,530 million baht, benchmarked on elevated rail.", "Stakeholders, and fixes for privacy, inequality and safety."] },
      { id: "contribution", title: "My part", body: "I pitched the concept in English in class." },
    ],
  },
  {
    // Owner, 2026-12-14: PM2.5 PDF, "Task 1: Survey of Technology and Innovation for Social Good". TODO(owner): course, her part, month.
    slug: "pm25-air-guardian",
    title: "Air Guardian: PM2.5 in Chiang Mai",
    where: "Technology for social good · KMUTT",
    kind: "Academic",
    academicRank: 30,
    categories: ["Academic", "Social Innovation"],
    period: "2026",
    date: "2026",
    summary: "A survey of how PM2.5 harms children and older adults in Mueang Chiang Mai, and an innovation concept: solar-powered towers that clean the air, find the source and warn people.",
    tags: ["Problem Tree", "SDGs", "SWOT", "Innovation Concept", "English Pitching"],
    tier: 2,
    thumbnail: { src: "/images/projects/pm25/cover.webp", alt: "Solution slide: a tree-shaped air purifier tower and a coverage map of the area." },
    deck: { title: "Presentation slides", context: "KMUTT", slides: pm25Deck },
    caseStudy: [
      { id: "problem", title: "Problem", body: "On 31 March 2026, PM2.5 in Chang Phueak reached 104.2 µg/m³, almost three times the Thai standard of 37.5. Children's lungs are still developing, and older adults often have chronic illness." },
      { id: "solution", title: "Air Guardian Network", items: ["Solar-powered towers with HEPA, carbon and PECO filters clean the air within 1–2 km.", "Sensors, wind data and AI suggest where the pollution comes from.", "Alerts on screens, loudspeakers in 3 languages, an app and QR guides."] },
      { id: "learnings", title: "Recommendations", body: "The towers protect people in the short term; the lasting fix is at the source, such as helping farmers stop burning." },
      { id: "contribution", title: "My part", body: "I pitched the concept in English in class." },
    ],
  },
];

const kindOrder: Record<string, number> = { Startup: 0, Internship: 1, Experience: 2, Hackathon: 3, Academic: 4, Personal: 5 };

/**
 * Owner (2026-12-13): group by type (Startup → Internship → Hackathon → Academic). Inside a type, newest
 * first; Academic projects instead go biggest first (`academicRank`). Used everywhere: home carousel,
 * /work, prev/next links, sitemap.
 */
/**
 * Owner 2026-12-14: Academic work was too much. These are cut from the site (content kept above, so a
 * project can come back by removing its slug here). Reason: little relevance to BA / SA / Product / Data.
 */
const hiddenSlugs = new Set<string>([
  "internet-for-learning", "mai-bin-karaoke", "opportunity-list", "kepa-karaoke", "song-wat-tourism-research",
  "inthanin", "ujm-fruit-market", "humanica-gen-z-hr",
  "tech-trends-2026-report", "water-order-bpmn", "buildit-rental-bpmn",
]);

const fieldsBySlug: Record<string, ProjectField | ProjectField[]> = {
  "skybus-bangkok-2100": "Product & UX", "pm25-air-guardian": "Business & Strategy",
  "cosaki": ["Business & Strategy", "Finance & Banking"], "brownie-business": ["Business & Strategy", "Finance & Banking"], "thailand-post-transformation": "Business & Strategy",
  "blockbuster-vs-netflix": "Business & Strategy", "ai-agriculture-report": "Business & Strategy", "noodle-plus": ["Business & Strategy", "Finance & Banking"],
  "sit-sticker-line": "Business & Strategy", "smart-adviser": "Business & Strategy",
  "sun-sola": "Product & UX", "paw-guardian": "Product & UX", "hello-world-hippo": "Product & UX", "https-trust-provenance": ["Finance & Banking", "Product & UX"],
  "suan-thonburi-rom-park-safety": "Product & UX", "focus-room": "Product & UX", "ujm-healthy-food-app": "Product & UX",
  "ujm-travel-booking": "Product & UX", "my-bubble-tea-journey": "Product & UX", "unicost-thailand": ["Finance & Banking", "Product & UX"], "project-signal": "Product & UX", "sit-camp-ta": "Product & UX", "sit-festival-booth": ["Business & Strategy", "Finance & Banking"], "reborn-as-foi-thong": "Product & UX",
  "smartprocure": "Systems & Process", "tsb-go-plus": "Systems & Process", "requisio": "Systems & Process",
  "getaway-leave-app": "Systems & Process", "sitsum": "Systems & Process",
  "tham-fun-clinic-hr": "Systems & Process",
  "tangmod": "Data & AI", "cafe-sales-dashboard": "Data & AI", "stem-graduates-dashboard": "Data & AI",
  "natural-sites-dashboard": "Data & AI", "rubber-data-ai-pipeline": "Data & AI", "starbucks-senior-app-adoption": "Data & AI",
  "new-year-road-accidents": "Data & AI",
};

export const projects: Project[] = projectList
  .filter((p) => !hiddenSlugs.has(p.slug))
  .map((p) => ({ ...p, fields: [fieldsBySlug[p.slug] ?? []].flat() }))
  .sort(
    (a, b) =>
      (kindOrder[a.kind ?? ""] ?? 9) - (kindOrder[b.kind ?? ""] ?? 9) ||
      (a.academicRank ?? 99) - (b.academicRank ?? 99) ||
      (b.date ?? "").localeCompare(a.date ?? ""),
  );

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectOrThrow(slug: ProjectSlug): Project {
  const project = getProject(slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}

import type { Project, ProjectImage, ProjectSlug } from "@/lib/types";

// Source: docs/MASTER_PROMPT.md §6. Facts ONLY from the brief or the owner.
// Missing information is left undefined (UI shows a "coming soon" state) and marked TODO(owner).
// Array order = display order. Cosaki must stay first and the only tier-1 project.

// Cosaki final pitch deck (owner-supplied PDF, 33 slides; 27–33 are backup slides).
// Rendered to public/images/projects/cosaki/deck/NN.webp (1600×900).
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

const cosakiDeck: ProjectImage[] = cosakiDeckTitles.map((title, i) => ({
  src: `/images/projects/cosaki/deck/${String(i + 1).padStart(2, "0")}.webp`,
  alt: `Slide ${i + 1} of ${cosakiDeckTitles.length}: ${title}`,
  caption: title,
}));

export const projects: Project[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "cosaki",
    title: "Cosaki",
    kind: "Startup",
    categories: ["Startup", "Product Strategy", "Business Development"],
    role: "Co-Founder & Business Lead",
    event: "SIT Innoventure",
    achievement: "Top 5 out of 18 teams",
    // TODO(owner): period / year, team size.
    summary:
      "A cosplay costume rental platform concept focused on improving booking reliability, reducing transaction uncertainty, and creating a more trustworthy rental experience.",
    tags: [
      "Problem Discovery",
      "User Interviews",
      "Business Model",
      "Requirements",
      "Workflow Design",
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
      note: "The deck presented on the day of the final pitch.",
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
            alt: "A group of four cosplayers at a cosplay event, one holding a Cosaki flyer.",
          },
          {
            src: "/images/projects/cosaki/research/08.webp",
            alt: "A cosplayer holding a Cosaki flyer next to another cosplayer in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/01.webp",
            alt: "Cosplayers resting on the mall floor during the event, one reading a Cosaki flyer.",
          },
          {
            src: "/images/projects/cosaki/research/05.webp",
            alt: "Three cosplayers posing together inside MCC Hall.",
          },
          {
            src: "/images/projects/cosaki/research/02.webp",
            alt: "Two cosplayers posing at a railing in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/03.webp",
            alt: "Two cosplayers taking photos at a photo booth in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/04.webp",
            alt: "Two cosplayers posing in front of a glass wall.",
          },
          {
            src: "/images/projects/cosaki/research/06.webp",
            alt: "Two cosplayers sitting on a bench in the mall.",
          },
          {
            src: "/images/projects/cosaki/research/07.webp",
            alt: "Two cosplayers posing at a railing overlooking the mall.",
          },
          {
            src: "/images/projects/cosaki/research/09.webp",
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
            alt: "The Cosaki booth: a project poster, flyers, a laptop and tablet showing the app design, and a purple cosplay costume on a hanger.",
            caption: "The Cosaki booth at SIT Innoventure 2026.",
            tall: true,
          },
          {
            src: "/images/projects/cosaki/pitch-stage.webp",
            alt: "Two Cosaki team members presenting on stage with microphones, KMUTT and SIT logos beside them.",
            caption: "Pitching Cosaki on stage.",
          },
          {
            src: "/images/projects/cosaki/booth-visitors.webp",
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
    kind: "Internship",
    categories: ["Internship", "Digital Product", "Business Process"],
    role: "Software Developer Intern", // official internship title
    organization: "Pakarang Supply",
    // Facts below from the owner's previous portfolio (owner-supplied, 2026-12-13).
    event: "NIA Innovator Journey",
    period: "June – August 2026",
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
        body: "Completed Innovator Journey, a 5-day training on the STEAM4INNOVATOR framework by NIA (National Innovation Agency), to prepare for working with the business owner at Pakarang Supply.",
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
            alt: "A team working together at a table with laptops and tablets.",
            span: "feature",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/02.webp",
            alt: "Mapping ideas on sticky notes during a workshop.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/06.webp",
            alt: "Two participants presenting their idea to the room.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/11.webp",
            alt: "Group photo of all participants and organizers on a staircase.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/01.webp",
            alt: "Participants gathered around a board during a group activity.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/08.webp",
            alt: "A participant sharing an idea with a microphone.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/03.webp",
            alt: "A mentor giving feedback to a team at their table.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/10.webp",
            alt: "A participant in front of the Innovator Journey backdrop.",
            position: "50% 30%",
            span: "tall",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/05.webp",
            alt: "Three participants reviewing work on a laptop.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/09.webp",
            alt: "Four participants holding small prizes from an activity.",
            span: "wide",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/07.webp",
            alt: "A participant speaking with a microphone during a session.",
          },
          {
            src: "/images/projects/smartprocure/innovator-journey/12.webp",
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
            alt: "A participant receiving a certificate on stage.",
          },
          {
            src: "/images/projects/smartprocure/certificate/02.webp",
            alt: "Three participants holding certificates beside a presenter.",
          },
          {
            src: "/images/projects/smartprocure/certificate/03.webp",
            alt: "Group photo of participants holding certificates in front of the Innovator Journey screen.",
          },
          {
            src: "/images/projects/smartprocure/certificate/04.webp",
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
    kind: "Hackathon",
    categories: ["Hackathon", "Digital Solution", "Business & Technology"],
    event: "AXTRA MILE Hackathon",
    achievement: "Top 10 out of 113 teams",
    // TODO(owner): one-sentence summary, role, problem, solution, team.
    tags: ["Problem Solving", "Idea Development", "Digital Solution"],
    tier: 2,
    caseStudy: [
      {
        id: "outcomes",
        title: "Recognition",
        items: ["Top 10 out of 113 teams at the AXTRA MILE Hackathon."],
      },
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Other projects — only names (and event/award where stated) are known.
     TODO(owner): summary, role, year, kind, tags, images for each. */
  {
    slug: "paw-guardian",
    title: "Paw Guardian",
    kind: "Hackathon",
    categories: ["Hackathon"],
    event: "NTU Hackathon",
    achievement: "Honorable Mention",
    tags: [],
    tier: 3,
    caseStudy: [],
  },
  {
    slug: "hello-world-hippo",
    title: "Hello World HIPPO",
    subtitle: "Classroom Booking",
    categories: [],
    tags: [],
    tier: 3,
    caseStudy: [],
  },
  {
    slug: "sun-sola",
    title: "SUN SOLA",
    categories: [],
    tags: [],
    tier: 3,
    caseStudy: [],
  },
  {
    slug: "suan-thonburi-rom-park-safety",
    title: "Suan Thonburi Rom Park Safety",
    categories: [],
    tags: [],
    tier: 3,
    caseStudy: [],
  },
  {
    slug: "ai-investment-news-automation",
    title: "AI Investment News Automation",
    categories: [],
    tags: [],
    tier: 3,
    caseStudy: [],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectOrThrow(slug: ProjectSlug): Project {
  const project = getProject(slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}

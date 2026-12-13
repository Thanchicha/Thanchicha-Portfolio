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
    role: "Co-Founder & Business Lead",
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
            alt: "Four team members discussing ideas over large sheets of paper.",
            span: "feature",
          },
          {
            src: "/images/projects/smart-adviser/01.webp",
            alt: "A team member answering a mentor’s question with a microphone.",
            position: "50% 35%",
          },
          {
            src: "/images/projects/smart-adviser/02.webp",
            alt: "A team member sharing an idea with a mentor at the team table.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/smart-adviser/04.webp",
            alt: "The team posing with CP AXTRA, Makro and Lotus’s signs in front of the hackathon backdrop.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/smart-adviser/05.webp",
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
            alt: "Two team members presenting the game on a laptop, with the controller on the table.",
            span: "feature",
          },
          {
            src: "/images/projects/paw-guardian/02.webp",
            alt: "Testing a button controller connected to a laptop during the build.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/paw-guardian/03.webp",
            alt: "Two team members receiving the Honorable Mention award.",
            position: "50% 35%",
          },
          {
            src: "/images/projects/paw-guardian/04.webp",
            alt: "Four participants giving a thumbs-up after the event.",
            position: "50% 40%",
          },
          {
            src: "/images/projects/paw-guardian/05.webp",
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
          { src: "/images/projects/hello-world-hippo/01.webp", alt: "The team presenting their classroom booking redesign.", span: "feature", position: "50% 35%" },
          { src: "/images/projects/hello-world-hippo/02.webp", alt: "The team on stage for the Popular Vote award (from a social media post).", span: "tall", position: "50% 60%" },
          { src: "/images/projects/hello-world-hippo/03.webp", alt: "The team holding prizes for the Best Website award (from a social media post).", span: "tall", position: "50% 60%" },
          { src: "/images/projects/hello-world-hippo/04.webp", alt: "Coding a form page in React on a laptop during the project.", span: "tall", position: "50% 30%" },
          { src: "/images/projects/hello-world-hippo/05.webp", alt: "Group photo at the bootcamp’s Tailwind CSS session.", span: "wide", position: "50% 55%" },
          { src: "/images/projects/hello-world-hippo/06.webp", alt: "Two team members watching the presentations.", position: "40% 40%" },
          { src: "/images/projects/hello-world-hippo/07.webp", alt: "Three team members holding Hello World HIPPO 2025 prizes.", position: "50% 40%" },
          { src: "/images/projects/hello-world-hippo/08.webp", alt: "Team members standing in line during the award announcement.", position: "50% 35%" },
          { src: "/images/projects/hello-world-hippo/09.webp", alt: "Participants working on laptops in a computer lab." },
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
    tags: ["React", "Tailwind CSS", "REST API", "MySQL"],
    // Owner-supplied link (2026-12-13).
    liveUrl: "https://sun-sola-marketplace.vercel.app/",
    // Owner-supplied screenshots of the final version (2026-12-13), cropped to one size (1600×881).
    screens: {
      context: "Final version · sun-sola-marketplace.vercel.app",
      note: "Shops, reviews and prices on these screens are sample data.",
      aspect: "1600 / 881",
      slides: [
          { src: "/images/projects/sun-sola/screens/01.webp", alt: "SUN SOLA home page: a solar-panel banner with the tagline and a Go to shop button.", caption: "Home" },
          { src: "/images/projects/sun-sola/screens/02.webp", alt: "Login window with email and password fields beside the SUN SOLA logo.", caption: "Login" },
          { src: "/images/projects/sun-sola/screens/03.webp", alt: "All shops page with a grid of recommended solar shops, each with a rating.", caption: "All shops" },
          { src: "/images/projects/sun-sola/screens/04.webp", alt: "Shop page with the shop logo, a 4.6 out of 5 rating, the latest review with photos, and a photo gallery.", caption: "Shop page" },
          { src: "/images/projects/sun-sola/screens/05.webp", alt: "Shop details: an about paragraph, contact links and products with specs and prices.", caption: "Shop details & products" },
          { src: "/images/projects/sun-sola/screens/06.webp", alt: "Reviews page with a star-rating breakdown, star filters and a review with photos.", caption: "Reviews" },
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
        // feature + tall + 2 singles = 2 full rows on lg (4 columns) and 4 full rows on phones.
        images: [
          { src: "/images/projects/sun-sola/01.webp", alt: "Coding on a laptop during SIT Hackathon 2025.", span: "feature", position: "55% 40%" },
          { src: "/images/projects/sun-sola/02.webp", alt: "Peace signs in front of a laptop running the back end, with the SUN SOLA shop page on the monitor.", span: "tall", position: "50% 45%" },
          { src: "/images/projects/sun-sola/03.webp", alt: "Working at a computer in the hackathon room.", position: "40% 40%" },
          { src: "/images/projects/sun-sola/04.webp", alt: "Two participants discussing work at a laptop.", position: "60% 40%" },
        ],
      },
    ],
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
          "Tested create, read, update and delete flows; fixed front-end–back-end issues",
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
    academicRank: 2,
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
      note: "The team’s class presentation. Names and student IDs on the cover are hidden.",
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
          { src: "/images/projects/brownie-business/01.webp", alt: "The team taking a selfie on selling day, one holding a cardboard collection box.", span: "feature", position: "50% 35%" },
          { src: "/images/projects/brownie-business/02.webp", alt: "Two wrapped chocolate-almond brownies held up in front of a box of stock.", span: "tall" },
          { src: "/images/projects/brownie-business/03.webp", alt: "The busking show: performers with microphones in front of an outdoor stage, two donation boxes on chairs.", span: "tall" },
        ],
      },
    ],
    deck: {
      title: "Presentation slides",
      context: "DSI204 Introduction to Business · KMUTT",
      note: "The team’s class presentation (in Thai). Slides with names, student IDs and shipping labels are left out.",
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
    academicRank: 5,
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
      note: "The team’s class presentation (in Thai). Slides with names and student IDs are left out.",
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
    academicRank: 6,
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
      note: "My slides (in Thai). The student ID on the cover is hidden.",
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
    academicRank: 4,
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
          { src: "/images/projects/kepa-karaoke/storefront.webp", alt: "Concept image of the Kepa Karaoke shop front, with the mascot waving at the door.", span: "feature" },
          { src: "/images/projects/kepa-karaoke/brand.webp", alt: "The Kepa Karaoke logo and its mascot.", span: "wide", position: "50% 50%" },
          { src: "/images/projects/kepa-karaoke/battle-room.webp", alt: "Concept image of a neon battle room where friends sing and dance against each other." },
          { src: "/images/projects/kepa-karaoke/princess-room.webp", alt: "Concept image of a princess-themed room with costumes and a castle backdrop." },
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
    academicRank: 3,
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
          { src: "/images/projects/humanica/visit-group.webp", alt: "Our group with two Humanica hosts in front of the Humanica logo wall.", span: "feature", position: "50% 45%" },
          { src: "/images/projects/humanica/visit-interview.webp", alt: "The interview: students and Humanica staff around a white meeting table.", span: "wide" },
          { src: "/images/projects/humanica/visit-lobby.webp", alt: "Humanica hosts talking with the students in the lobby.", span: "wide", position: "50% 40%" },
        ],
      },
      {
        id: "office",
        title: "Human Space",
        context: "Staff areas photographed during the visit, with permission",
        // feature + 4 singles = 2 full rows on lg (4 columns) and 4 full rows on phones.
        images: [
          { src: "/images/projects/humanica/sign.webp", alt: "The Human Space sign above a long counter with bar stools.", span: "feature" },
          { src: "/images/projects/humanica/lounge.webp", alt: "A lounge with a grey corner sofa beside a staircase." },
          { src: "/images/projects/humanica/foosball.webp", alt: "A foosball table in front of a shelf of plants and a screen." },
          { src: "/images/projects/humanica/gym.webp", alt: "The staff gym with treadmills, weights and a punching bag." },
          { src: "/images/projects/humanica/massage.webp", alt: "A quiet rest room with massage chairs and armchairs." },
        ],
      },
    ],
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
];

const kindOrder: Record<string, number> = { Startup: 0, Internship: 1, Hackathon: 2, Academic: 3 };

/**
 * Owner (2026-12-13): group by type (Startup → Internship → Hackathon → Academic). Inside a type, newest
 * first; Academic projects instead go biggest first (`academicRank`). Used everywhere: home carousel,
 * /work, prev/next links, sitemap.
 */
export const projects: Project[] = [...projectList].sort(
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

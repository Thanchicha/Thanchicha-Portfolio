import type { Profile } from "@/lib/types";

// Source: docs/MASTER_PROMPT.md §4 (Hero) and §8 (Contact).

export const profile: Profile = {
  firstName: "Thanchicha",
  lastName: "Hempichit",

  headline: ["Business curiosity.", "Technological perspective."],
  supporting: "Connecting Business, People, Data & Technology.",
  intro:
    "Digital Service Innovation student exploring the intersection of business strategy, technology, and data. Interested in transforming complex problems into practical digital solutions.",

  heroRoles: ["Business Analyst", "Data Analyst", "Product Development"],
  meta: ["Bangkok, Thailand", "Digital Service Innovation", "KMUTT"],

  location: "Bangkok, Thailand",
  email: "thanchicha.hemp@gmail.com",

  socials: {
    // Owner-supplied (2026-12-13).
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/thanchicha-hempichit-6bba1233b/",
    },
    github: { label: "GitHub", href: "https://github.com/Thanchicha" },
  },

  contact: {
    headline: "Let's connect.",
    text: "Interested in meaningful digital products, business challenges, and opportunities to create impact through technology.",
  },

  portrait: { src: "/images/portrait/portrait.webp", alt: "Portrait of Thanchicha Hempichit" },
  portraitCutout: { src: "/images/portrait/portrait-cutout.webp", alt: "Portrait of Thanchicha Hempichit" },

  badgeText: "Business × Technology × Data × Product × ",
  monogram: "TH",
};

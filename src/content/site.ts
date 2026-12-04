/**
 * All readable text, links and illustrations of the site live here.
 * Edit this file to change copy; components only render what they are given.
 *
 * Anything marked [Placeholder] is example text waiting to be replaced.
 *
 * Adding an illustration:
 *   1. put the file in public/images/yuriku/
 *   2. import it below (the import gives Next.js its size and a blur placeholder)
 *   3. add it to `illustrations` with a descriptive `alt`, then use it (hero, profile, …)
 *
 * Adding a project: add an entry to `projects.items` (see the `Project` type for fields).
 */
import type { Illustration, SiteContent } from "@/types/content";

import doublePeace from "../../public/images/yuriku/double-peace.webp";
import expressions from "../../public/images/yuriku/expressions.webp";
import fullBody from "../../public/images/yuriku/full-body.webp";
import peaceHandOnHipCutout from "../../public/images/yuriku/peace-hand-on-hip-cutout.webp";
import peaceHandOnHip from "../../public/images/yuriku/peace-hand-on-hip.webp";
import portrait from "../../public/images/yuriku/portrait.webp";

const GITHUB_URL = "https://github.com/HanashiroYuriku";
const PORTFOLIO_URL = "https://dionisius.seleniasync.com";

const illustrations = {
  fullBody: {
    id: "full-body",
    src: fullBody,
    alt: "Full-length illustration of Yuriku: long silver hair with a triangle hair clip, a loose pale-blue cardigan over a white T-shirt, a light cargo mini skirt with a black belt, black thigh-high socks and boots, one hand on her hip and a peace sign by her eye.",
    caption: "Everyday Yuriku",
  },
  portrait: {
    id: "portrait",
    src: portrait,
    alt: "Bust portrait of Yuriku smiling softly, one hand raised near her cheek; silver hair, grey eyes, a black choker and a pale-blue cardigan.",
    caption: "A quiet smile",
  },
  doublePeace: {
    id: "double-peace",
    src: doublePeace,
    alt: "Yuriku from the thighs up making a peace sign with both hands beside her eyes, wearing a pale-blue cardigan, white T-shirt and light cargo skirt.",
    caption: "Double peace",
  },
  peaceHandOnHip: {
    id: "peace-hand-on-hip",
    src: peaceHandOnHip,
    alt: "Yuriku from the thighs up with one hand on her hip and a peace sign by her right eye, calm expression.",
    caption: "Peace, but composed",
  },
  // Transparent cut-out of peace-hand-on-hip (made with `npm run cutout`), for the hero.
  peaceHandOnHipCutout: {
    id: "peace-hand-on-hip-cutout",
    src: peaceHandOnHipCutout,
    alt: "Yuriku from the thighs up with one hand on her hip and a peace sign by her right eye, calm expression; silver hair, a pale-blue cardigan over a white T-shirt and a light cargo skirt.",
    caption: "Peace, but composed",
  },
  expressions: {
    id: "expressions",
    src: expressions,
    alt: "Expression sheet of Yuriku in four panels, labelled gentle, smug, deadpan and surprised.",
    caption: "Expression sheet — gentle, smug, deadpan, surprised",
  },
} satisfies Record<string, Illustration>;

export const site: SiteContent = {
  ui: {
    skipToContent: "Skip to content",
    navLabel: "Sections",
    opensInNewTab: "opens in a new tab",
    projects: {
      role: "Role",
      tags: "Stack and topics",
      empty: "New projects are on their way.",
    },
  },

  meta: {
    title: "Hanashiro Yuriku · 花城優莉玖",
    description:
      "The home of Hanashiro Yuriku — a creative persona and backend developer (Go, .NET). Illustrations, the meaning of the name, and links to code and work, under a jasmine-scented dusk sky.",
    url: "https://yuriku.seleniasync.com", // [Placeholder] replace with the real domain
    locale: "en_US",
  },

  name: {
    romaji: "Hanashiro Yuriku",
    kanji: "花城優莉玖",
    kana: "はなしろ ゆりく",
  },

  nav: [
    { href: "#name", label: "Name", kanji: "名" },
    { href: "#profile", label: "Profile", kanji: "人" },
    { href: "#projects", label: "Projects", kanji: "制" },
    { href: "#works", label: "Works", kanji: "作" },
  ],

  hero: {
    eyebrow: { ja: "花城の夕暮れ", en: "Flower Castle at Dusk" },
    tagline: "Writes quiet backends by day; gathers jasmine when the sky turns violet.",
    illustration: illustrations.peaceHandOnHipCutout,
    primaryCta: { label: "See the projects", href: "#projects" },
    secondaryCta: { label: "Meet Yuriku", href: "#profile" },
  },

  nameMeaning: {
    id: "name",
    kanji: "名の由来",
    eyebrow: "名の由来 · Origin of the name",
    title: "Four characters, one evening",
    intro: "Each part of the name is a small picture. Put together, they describe this place.",
    parts: [
      {
        kanji: "花城",
        reading: "Hanashiro",
        kana: "はなしろ",
        meaning: "Flower castle",
        note: "A white castle wrapped in blossoms — the home this site is named after.",
        motif: "castle",
      },
      {
        kanji: "優",
        reading: "Yu",
        kana: "ゆ",
        meaning: "Graceful, gentle",
        note: "Kindness carried with quiet poise, never in a hurry.",
        motif: "grace",
      },
      {
        kanji: "莉",
        reading: "Ri",
        kana: "り",
        meaning: "Jasmine",
        note: "The white flower that opens as the evening cools.",
        motif: "jasmine",
      },
      {
        kanji: "玖",
        reading: "Ku",
        kana: "く",
        meaning: "Jewel",
        note: "A small jade-like stone, polished and kept close.",
        motif: "jewel",
      },
    ],
  },

  profile: {
    id: "profile",
    kanji: "人物",
    eyebrow: "人物 · Profile",
    title: "Hanashiro Yuriku",
    portrait: illustrations.portrait,
    role: "PM",
    facts: [
      { label: "Role", kanji: "役", value: "PM" },
      { label: "Likes", kanji: "好", value: "Coffee, matcha, tea, the moon" },
      { label: "Dislikes", kanji: "苦", value: "Flaky tests, rushing" },
      { label: "Colours", kanji: "色", value: "Jasmine white, dusk violet, jade" },
      { label: "Birthday", kanji: "誕", value: "May 20" },
    ],
    motto: {
      text: "[Placeholder] 静かに、美しく。",
      translation: "[Placeholder] Quietly, and beautifully.",
    },
  },

  projects: {
    id: "projects",
    kanji: "制作",
    eyebrow: "制作 · Projects",
    title: "Projects",
    intro: "A few things built along the way.",
    // [Placeholder] Replace these three examples with your own projects.
    items: [
      {
        id: "project-one",
        title: "[Placeholder] Project one",
        summary:
          "[Placeholder] One or two sentences on what it is, who it is for and what changed because of it.",
        role: "PM",
        year: "2026",
        status: "Live",
        tags: ["Go", "PostgreSQL", "Docker"],
        links: [{ label: "Repository", href: GITHUB_URL }],
      },
      {
        id: "project-two",
        title: "[Placeholder] Project two",
        summary: "[Placeholder] A short description of the problem and the outcome.",
        role: "PM",
        year: "2025",
        status: "In progress",
        tags: [".NET", "Azure", "REST API"],
      },
      {
        id: "project-three",
        title: "[Placeholder] Project three",
        summary: "[Placeholder] What you learned, or what you would do differently next time.",
        year: "2024",
        status: "Archived",
        tags: ["Planning", "Roadmap"],
        links: [{ label: "Case study", href: PORTFOLIO_URL }],
      },
    ],
  },

  works: {
    id: "works",
    kanji: "作品",
    eyebrow: "作品 · Works",
    title: "Where the work lives",
    intro: "This garden is for Yuriku. The code and the professional work are kept elsewhere.",
    links: [
      {
        label: "GitHub",
        kanji: "庫",
        href: GITHUB_URL,
        description: "Code, experiments and the night-festival profile.",
      },
      {
        label: "Portfolio",
        kanji: "履",
        href: PORTFOLIO_URL,
        description: "Professional projects and experience in backend systems.",
      },
    ],
  },

  footer: {
    farewell: "また夕暮れに",
    farewellTranslation: "Until the next dusk — the jasmine will still be here.",
    links: [
      { label: "GitHub", href: GITHUB_URL },
      { label: "Portfolio", href: PORTFOLIO_URL },
    ],
    copyright:
      "Hanashiro Yuriku. Illustrations and ornaments are original; please ask before reuse.",
  },
};

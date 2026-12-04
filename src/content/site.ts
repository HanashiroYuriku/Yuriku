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
      features: "Highlights",
      more: "More projects",
    },
  },

  meta: {
    title: "Hanashiro Yuriku · 花城優莉玖",
    description:
      "The home of Hanashiro Yuriku — the pen name behind a handful of software projects (Go, .NET, Next.js). Illustrations, the meaning of the name, and links to code and work, under a jasmine-scented dusk sky.",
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
    tagline: "Builds quiet, careful software by day; gathers jasmine when the sky turns violet.",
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
      text: "静かに、美しく。",
      translation: "Quietly, and beautifully.",
    },
  },

  projects: {
    id: "projects",
    kanji: "制作",
    eyebrow: "制作 · Projects",
    title: "Projects",
    intro: "A few things built along the way.",
    shown: 6,
    items: [
      {
        id: "aino",
        title: "Aino",
        subtitle: "ASP.NET Core MVC template",
        category: "Personal project",
        summary:
          "A starter template for ASP.NET Core MVC applications, with modular design patterns for monolithic web systems.",
        date: "September 2026",
        status: "On hold",
        tags: [".NET", "C#", "ASP.NET Core MVC"],
        features: ["MVC architecture", "Modular structure"],
        links: [{ label: "Repository", href: `${GITHUB_URL}/Aino` }],
      },
      {
        id: "pulonia",
        title: "Pulonia",
        subtitle: "Network pinger service",
        category: "Personal project",
        summary:
          "A background telemetry service that watches store network health and ping latency across distributed branches.",
        date: "August 2026",
        status: "On hold",
        tags: [".NET", "C#", "Worker Service"],
        features: ["Automated telemetry", "Network ping worker", "Clean Architecture"],
        links: [{ label: "Repository", href: `${GITHUB_URL}/Pulonia` }],
      },
      {
        id: "sandrone",
        title: "Sandrone",
        subtitle: "Next.js frontend template",
        category: "Personal project",
        summary:
          "A Next.js template in TypeScript and Tailwind CSS, shaped for monitoring dashboards and telemetry visualisation.",
        date: "August 2026",
        status: "On hold",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
        features: ["Dashboard layout", "Responsive design", "Component-driven UI"],
        links: [{ label: "Repository", href: `${GITHUB_URL}/sandrone` }],
      },
      {
        id: "columbina",
        title: "Columbina",
        subtitle: ".NET backend template",
        category: "Personal project",
        summary:
          "A .NET API template built on Clean Architecture, CQRS and vertical slices, with a focus on scalability, security and easy teamwork. Unit tests and Docker are still to come.",
        date: "July 2026",
        status: "Maintained",
        tags: [".NET", "C#", "Cortex.Mediator", "Pomelo"],
        features: [
          "Custom validator",
          "Global error handler",
          "JWT authentication",
          "RBAC",
          "CQRS",
          "Transaction manager",
          "Pagination",
          "Swagger",
          "Structured logging",
          "Standard API response and RFC error format",
          "Bcrypt hashing",
        ],
        license: "MIT License",
        links: [{ label: "Repository", href: `${GITHUB_URL}/Columbina` }],
      },
      {
        id: "robin",
        title: "Robin",
        subtitle: "Lyrics player for the terminal",
        category: "Personal project",
        summary:
          "A terminal app that plays song lyrics with a synchronised typewriter effect, built with a strict separation of concerns and careful terminal state handling.",
        date: "May 2026",
        status: "Finished",
        tags: ["Go", "Bubble Tea", "Lip Gloss"],
        features: [
          "Model-View-Update",
          "Repository pattern",
          "Synchronised rendering engine",
          "Data-driven configuration",
          "Separation of concerns",
        ],
        license: "MIT License",
        links: [{ label: "Repository", href: `${GITHUB_URL}/robin` }],
      },
      {
        id: "furina",
        title: "Furina",
        subtitle: "RESTful API",
        category: "Personal project",
        summary:
          "Built on the Ayaka template: an API that works out Genshin Impact character ascensions, tracks weapon upgrades and plans daily farming.",
        date: "April 2026",
        status: "Ongoing",
        tags: ["Go", "PostgreSQL", "Fiber"],
        features: [
          "RESTful design",
          "Time-based schedule tracker",
          "Resource calculation engine",
          "Inventory management",
          "Automated farming roadmap",
        ],
        links: [{ label: "Repository", href: `${GITHUB_URL}/furina` }],
      },
      {
        id: "ayaka",
        title: "Ayaka",
        subtitle: "Go backend template",
        category: "Personal project",
        summary:
          "A Go API template built on Clean Architecture, with a focus on scalability, security and easy teamwork.",
        date: "April 2026",
        status: "Maintained",
        tags: ["Go", "PostgreSQL", "Fiber", "Testify", "JWT", "SMTP"],
        features: [
          "Hexagonal architecture",
          "GORM",
          "Custom validator",
          "SMTP integration",
          "Global error handler",
          "JWT authentication",
          "RBAC",
          "Transaction manager",
          "Swagger",
          "Structured logging",
          "Standard API response",
          "Bcrypt hashing",
          "Unit tests with mocks",
          "Docker",
        ],
        license: "MIT License",
        links: [{ label: "Repository", href: `${GITHUB_URL}/ayaka` }],
      },
      {
        id: "data-analyst-training",
        title: "Data Analyst Training",
        subtitle: "Dashboards",
        category: "Training",
        summary:
          "Dashboards on product sales, Netflix titles, electric vehicles and bike sales, made for a data analyst certification on Udemy.",
        date: "March 2026",
        tags: ["Excel", "MySQL", "Power BI", "Tableau"],
      },
      {
        id: "erp-on-web",
        title: "ERP on Web",
        subtitle: "Inventory module",
        category: "Internship",
        summary: "A web-based ERP, with an inventory and material management module.",
        date: "January 2025",
        tags: ["Go", "MariaDB", "Redis"],
      },
      {
        id: "manggung",
        title: "Manggung Hamlet",
        subtitle: "Village profile website",
        category: "Profile website",
        summary: "A website that shows the beauty of Manggung Hamlet.",
        date: "July 2024",
        tags: ["React"],
        links: [{ label: "Live site", href: "https://manggunggunungkidul.vercel.app/" }],
      },
      {
        id: "bread-store",
        title: "Bread Store",
        subtitle: "Mobile and web app",
        category: "Academic project",
        summary:
          "A RESTful API for a bread shop app: inventory, sales tracking and customer management.",
        role: "Backend",
        date: "June 2024",
        tags: ["PHP", "Laravel", "MySQL", "Flutter"],
      },
      {
        id: "laundry",
        title: "Laundry",
        subtitle: "Web app",
        category: "Academic project",
        summary: "A laundry website for booking pick-ups and reserving washing machines.",
        date: "December 2023",
        tags: ["PHP", "Laravel", "MySQL"],
      },
      {
        id: "restaurant",
        title: "Restaurant",
        subtitle: "Mobile app",
        category: "Academic project",
        summary: "A restaurant app for ordering food from your phone.",
        date: "December 2023",
        tags: ["PHP", "Laravel", "MySQL", "Flutter"],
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
        description: "Professional projects and experience.",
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

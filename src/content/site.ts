/**
 * All readable text, links and illustrations of the site live here.
 * Edit this file to change copy; components only render what they are given.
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
import faceDeadpan from "../../public/images/yuriku/face-deadpan.webp";
import faceGentle from "../../public/images/yuriku/face-gentle.webp";
import faceSmug from "../../public/images/yuriku/face-smug.webp";
import faceSurprised from "../../public/images/yuriku/face-surprised.webp";
import fullBody from "../../public/images/yuriku/full-body.webp";
import peaceHandOnHipCutout from "../../public/images/yuriku/peace-hand-on-hip-cutout.webp";
import peaceHandOnHip from "../../public/images/yuriku/peace-hand-on-hip.webp";
import portrait from "../../public/images/yuriku/portrait.webp";

const GITHUB_URL = "https://github.com/HanashiroYuriku";
const PORTFOLIO_URL = "https://dionisius.seleniasync.com";
const INSTAGRAM_URL = "https://www.instagram.com/hanashiroyuriku/";
const TIKTOK_URL = "https://www.tiktok.com/@hanashiroyuriku";
const EMAIL = "yuriku@seleniasync.com";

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
    seal: {
      // starts with the 花城 the seal shows, so voice control ("click 花城") finds it
      label: "花城 — press the Hanashiro seal",
      speech: {
        ja: "ぽんっ！花城の印、押しといたよ〜",
        en: "Pon! Stamped with the Hanashiro seal~",
      },
    },
    projects: {
      role: "Role",
      tags: "Stack and topics",
      empty: "New projects are on their way.",
      features: "Highlights",
      close: "Close",
      more: "More projects",
      stamps: {
        ongoing: "進行",
        maintained: "保守",
        finished: "完了",
        "on hold": "休止",
      },
    },
  },

  meta: {
    title: "Hanashiro Yuriku · 花城優莉玖",
    description:
      "The home of Hanashiro Yuriku; the pen name behind a handful of software projects. Illustrations, the meaning of the name, and links to code and work, under a jasmine-scented dusk sky.",
    url: "https://yuriku.seleniasync.com",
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
    moon: {
      label: "Look at the moon",
      speech: { ja: "月、めっちゃ綺麗ねー！笑", en: "The moon's sooo pretty tonight~! lol" },
      fullMoon: { ja: "今宵は満月", en: "Full moon tonight" },
      harvestMoon: { ja: "中秋の名月", en: "The harvest moon of mid-autumn" },
    },
    calendar: {
      months: [
        { ja: "睦月", en: "January" },
        { ja: "如月", en: "February" },
        { ja: "弥生", en: "March" },
        { ja: "卯月", en: "April" },
        { ja: "皐月", en: "May" },
        { ja: "水無月", en: "June" },
        { ja: "文月", en: "July" },
        { ja: "葉月", en: "August" },
        { ja: "長月", en: "September" },
        { ja: "神無月", en: "October" },
        { ja: "霜月", en: "November" },
        { ja: "師走", en: "December" },
      ],
      weekdays: [
        { ja: "日曜日", en: "Sunday" },
        { ja: "月曜日", en: "Monday" },
        { ja: "火曜日", en: "Tuesday" },
        { ja: "水曜日", en: "Wednesday" },
        { ja: "木曜日", en: "Thursday" },
        { ja: "金曜日", en: "Friday" },
        { ja: "土曜日", en: "Saturday" },
      ],
      tear: {
        label: "Tear off today's page",
        speech: {
          ja: "ちょっと！まだ今日だよ〜笑",
          en: "Hey! It's still today, silly~ lol",
        },
      },
      times: {
        asa: { ja: "朝", en: "morning" },
        hiru: { ja: "昼", en: "daytime" },
        yugure: { ja: "夕暮れ", en: "dusk" },
        yoi: { ja: "宵", en: "evening" },
        yofuke: { ja: "夜更け", en: "late night" },
      },
      moons: {
        shingetsu: { ja: "新月", en: "new moon" },
        mikazuki: { ja: "三日月", en: "crescent moon" },
        jogen: { ja: "上弦の月", en: "first quarter moon" },
        jusanya: { ja: "十三夜", en: "the thirteenth-night moon" },
        mangetsu: { ja: "満月", en: "full moon" },
        izayoi: { ja: "十六夜", en: "the moon after full" },
        kagen: { ja: "下弦の月", en: "last quarter moon" },
        ariake: { ja: "有明月", en: "the dawn moon" },
      },
    },
    hello: {
      label: "Say hi to Yuriku",
      speech: { ja: "やっほー、ゆりくだよ！", en: "Yahoo~! It's me, Yuriku!" },
    },
    greeting: {
      ja: "いらっしゃい！いろいろ触ってみてね〜",
      en: "Welcome! Go on, poke around~",
    },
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
        note: "A white castle wrapped in blossoms; the home this site is named after.",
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
    role: { ja: "花城の城主", en: "Keeper of The Castle" },
    facts: [
      { label: "Role", kanji: "役", value: "Chronicler of quiet nights, watcher of the moon" },
      { label: "Likes", kanji: "好", value: "Coffee, matcha, tea, the moon" },
      { label: "Dislikes", kanji: "苦", value: "Flaky tests, rushing" },
      { label: "Colours", kanji: "色", value: "Jasmine white, dusk violet, jade" },
      { label: "Birthday", kanji: "誕", value: "May 20" },
    ],
    motto: {
      text: "まず動かし、次に磨き、二度は書かず。",
      translation: "Make it work, then make it right; and never write it twice.",
    },
  },

  projects: {
    id: "projects",
    kanji: "制作",
    eyebrow: "制作 · Projects",
    title: "Projects",
    intro: "Personal projects, built for the joy of it.",
    shown: 9,
    items: [
      {
        id: "nicole",
        title: "Nicole",
        subtitle: "Laravel cPanel template",
        category: "Yuriku's Project",
        summary:
          "A Laravel and Inertia.js starter that runs on plain cPanel hosting with only PHP and MySQL. It carries the Sandrone UI and ships a kiosk ordering example with a cashier queue, receipts and a stock ledger.",
        date: "December 2026",
        status: "Maintained",
        tags: ["Laravel", "Inertia.js", "React", "TypeScript", "MySQL", "Tailwind CSS"],
        features: [
          "Username login and RBAC",
          "Activity log",
          "Server-side data tables",
          "Excel and PDF export",
          "Kiosk ordering and cashier queue",
          "Stock ledger",
          "Thermal receipt printing",
          "Polling instead of WebSocket",
          "One-ZIP cPanel release",
          "Feature tests",
        ],
        license: "MIT License",
        links: [{ label: "Repository", href: `${GITHUB_URL}/Nicole` }],
      },
      {
        id: "aino",
        title: "Aino",
        subtitle: "ASP.NET Core MVC template",
        category: "Yuriku's Project",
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
        category: "Yuriku's Project",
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
        category: "Yuriku's Project",
        summary:
          "A strictly typed, modular Next.js template for SaaS, ERP, kiosk and dashboard apps. One codebase builds for a Node server, a container or a static host, and an in-browser mock API lets every flow run before a backend exists.",
        date: "August 2026",
        status: "Maintained",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zod"],
        features: [
          "Feature-based modules",
          "Server, standalone and static builds",
          "Typed API client",
          "RBAC with wildcard permissions",
          "Server-side data tables",
          "CSV, Excel and PDF export",
          "Zod-validated forms and environment",
          "Offline kiosk sales queue",
          "Indonesian and English",
          "In-browser mock API",
          "Unit and end-to-end tests",
          "Docker and CI",
        ],
        license: "MIT License",
        links: [{ label: "Repository", href: `${GITHUB_URL}/sandrone` }],
      },
      {
        id: "columbina",
        title: "Columbina",
        subtitle: ".NET backend template",
        category: "Yuriku's Project",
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
        category: "Yuriku's Project",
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
        category: "Yuriku's Project",
        summary:
          "Built on the Ayaka template: an API that works out Genshin Impact character ascensions, tracks weapon upgrades and plans daily farming.",
        date: "April 2026",
        status: "On hold",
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
        category: "Yuriku's Project",
        summary:
          "A production-ready Go API template on Clean (Hexagonal) Architecture. Auth, migrations, logging and secure defaults are in place from the start, so a new project begins with business logic on day one.",
        date: "April 2026",
        status: "Maintained",
        tags: ["Go", "Fiber", "PostgreSQL", "GORM", "JWT", "Docker"],
        features: [
          "Hexagonal architecture",
          "Complete auth module",
          "Rotating refresh tokens with reuse detection",
          "Email verification and password reset",
          "Account lockout and rate limiting",
          "RBAC",
          "SQL migrations (goose)",
          "Transaction manager",
          "Type-safe pagination",
          "Global error handler",
          "Error messages in English and Indonesian",
          "Structured logging",
          "Health probes",
          "Swagger",
          "Tests, Docker and CI",
        ],
        license: "MIT License",
        links: [{ label: "Repository", href: `${GITHUB_URL}/ayaka` }],
      },
    ],
  },

  works: {
    id: "works",
    kanji: "作品",
    eyebrow: "作品 · Works",
    title: "Where the work lives",
    intro: "This garden is for Yuriku. The code and the professional work are kept elsewhere.",
    tanabata: {
      ja: "七夕",
      en: "Tonight the two stars meet across the river of heaven.",
    },
    links: [
      {
        label: "GitHub",
        kanji: "庫",
        kanjiReading: "くら",
        href: GITHUB_URL,
        description: "Code, experiments and the night-festival profile.",
      },
      {
        label: "Portfolio",
        kanji: "履",
        kanjiReading: "り",
        href: PORTFOLIO_URL,
        description: "Professional projects and experience.",
      },
    ],
  },

  footer: {
    farewell: "また夕暮れに",
    farewellTranslation: "Until the next dusk, the jasmine will still be here.",
    links: [
      // each lantern has Yuriku peek out above it: back from her profiles, or as the mail
      // address is copied
      {
        label: "Instagram",
        href: INSTAGRAM_URL,
        icon: "instagram",
        peek: {
          face: { src: faceDeadpan, alt: "" },
          says: { ja: "…ストーカーしてたでしょ？笑", en: "You were stalking me, weren't you? lol" },
        },
      },
      {
        label: "TikTok",
        href: TIKTOK_URL,
        icon: "tiktok",
        peek: {
          face: { src: faceGentle, alt: "" },
          says: { ja: "私の編集、どうだった？", en: "So, how were my edits?" },
        },
      },
      {
        label: `Email ${EMAIL}`,
        href: `mailto:${EMAIL}`,
        icon: "email",
        peek: {
          face: { src: faceSmug, alt: "" },
          says: { ja: "メアド、コピーしといたよ〜", en: "Copied my email for you~" },
          notCopied: { ja: `メアドはこれだよ → ${EMAIL}`, en: "That's my email, write to me~" },
        },
      },
    ],
    copyright:
      "Hanashiro Yuriku. Illustrations and ornaments are original; please ask before reuse.",
    wish: {
      label: "Wish upon the moon",
      note: { ja: "願い事を…", en: "make a wish" },
    },
    seasons: {
      nenmatsu: { ja: "よいお年を", en: "Have a good new year." },
      shogatsu: { ja: "あけましておめでとう", en: "Happy new year!" },
    },
  },

  notFound: {
    eyebrow: { ja: "まだ咲かぬ道", en: "Page not found" },
    title: "This path has not bloomed yet",
    body: "The page you were looking for isn't here. Perhaps it was never planted, or the evening wind carried it off with the petals.",
    cta: "Back to the castle",
    cameo: {
      face: { src: faceSurprised, alt: "" },
      says: { ja: "えっ、迷子？", en: "Wait, are you lost?" },
    },
  },
};

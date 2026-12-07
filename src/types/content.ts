import type { StaticImageData } from "next/image";

/** An in-page anchor link in the header navigation. */
export type NavItem = {
  /** Section id, e.g. "#gallery". */
  href: `#${string}`;
  label: string;
  /** One kanji shown as a small accent above the label. */
  kanji: string;
};

/** A link leaving the site. */
export type ExternalLink = {
  label: string;
  href: string;
  /** Short line under the label. */
  description?: string;
  kanji?: string;
  /** How the kanji reads, in kana; shown above it on hover or focus. */
  kanjiReading?: string;
};

/** The marks `SocialIcon` can draw. */
export type SocialIconName = "instagram" | "tiktok" | "email";

/**
 * Yuriku peeking out of a little round window (丸窓), with one of her faces cut from the
 * expression sheet, saying `says`.
 */
export type Cameo = {
  face: { src: StaticImageData; alt: string };
  says: Speech;
};

/**
 * A cameo above a footer lantern. For a profile she speaks when the
 * visitor comes back from it; for mail, as the address is copied (or `notCopied`, showing the
 * address, when the browser would not copy it).
 */
export type LanternPeek = Cameo & { notCopied?: Speech };

/**
 * A footer link shown as an icon; `label` stays as its accessible name. `https:` links open in
 * a new tab; a `mailto:` link opens the visitor's mail app.
 */
export type SocialLink = ExternalLink & { icon: SocialIconName; peek?: LanternPeek };

/** One illustration of Yuriku. `src` is a static import, so size and blur come for free. */
export type Illustration = {
  id: string;
  src: StaticImageData;
  /** Describe what is in the picture, for screen readers. Required. */
  alt: string;
  caption?: string;
};

/** Which small ornament decorates a name card. */
export type NameMotif = "castle" | "grace" | "jasmine" | "jewel";

export type NamePart = {
  kanji: string;
  /** Romanised reading, e.g. "Hanashiro". */
  reading: string;
  /** Kana reading, e.g. "はなしろ". */
  kana: string;
  /** Meaning in a few words. */
  meaning: string;
  /** One sentence of colour. */
  note: string;
  motif: NameMotif;
};

export type ProfileFact = {
  label: string;
  value: string;
  /** Japanese label shown as a small accent. */
  kanji?: string;
};

export type SectionCopy = {
  id: string;
  /** Large faint kanji behind the heading. */
  kanji: string;
  /** Small line above the heading. */
  eyebrow: string;
  title: string;
  intro?: string;
};

/** One project card. Only `title`, `summary` and `tags` are required. */
export type Project = {
  /** Stable key, e.g. "payments-gateway". */
  id: string;
  /** The project's name, e.g. "Ayaka". */
  title: string;
  /** What kind of thing it is, shown under the name, e.g. "Go backend template". */
  subtitle?: string;
  /** Where it came from, e.g. "Yuriku's Project", "Internship". */
  category?: string;
  /** One or two sentences: what it is and why it matters. */
  summary: string;
  /** Your part in it, e.g. "PM", "Backend". */
  role?: string;
  /** e.g. "April 2026" or "2024 – 2025". */
  date?: string;
  /** e.g. "Ongoing", "Maintained", "Finished", "On hold". */
  status?: string;
  /** Stack, shown as small tags. */
  tags: string[];
  /** Notable features, folded away under a "Highlights" toggle. */
  features?: string[];
  /** e.g. "MIT License". */
  license?: string;
  links?: Array<{ label: string; href: string }>;
  /** Optional cover picture (static import, like the illustrations). */
  image?: { src: StaticImageData; alt: string };
};

/** Small interface strings (buttons, labels for assistive tech). */
export type UiCopy = {
  skipToContent: string;
  navLabel: string;
  opensInNewTab: string;
  /** The 花城 seal (in Profile and the footer) answers when pressed. */
  seal: Talkative;
  projects: {
    /** Label before the role, e.g. "Role". */
    role: string;
    /** Label for the tag list, read by screen readers. */
    tags: string;
    /** Shown when `projects.items` is empty. */
    empty: string;
    /** Toggle that unfolds a project's feature list. */
    features: string;
    /** The same toggle while the list is open. */
    close: string;
    /** Toggle that unfolds the older projects; the count is added after it. */
    more: string;
    /**
     * Two kanji stamped on a card for each status (keyed by the lower-cased status, e.g.
     * "on hold"). A status without a stamp shows its English word only.
     */
    stamps: Record<string, string>;
  };
};

/** Something Yuriku says aloud: Japanese first, with an English line under it. */
export type Speech = { ja: string; en: string };

/** The hour in words (see lib/tonight): morning, daytime, dusk, evening, late night. */
export type TimeOfDay = "asa" | "hiru" | "yugure" | "yoi" | "yofuke";

/** The moon's traditional names through its cycle (see lib/tonight). */
export type MoonName =
  "shingetsu" | "mikazuki" | "jogen" | "jusanya" | "mangetsu" | "izayoi" | "kagen" | "ariake";

/** A picture that answers when pressed. `label` is the button's accessible name. */
export type Talkative = { label: string; speech: Speech };

export type SiteContent = {
  ui: UiCopy;
  meta: {
    title: string;
    description: string;
    /** Production URL, used for canonical links and Open Graph. */
    url: string;
    locale: string;
  };
  name: {
    romaji: string;
    kanji: string;
    kana: string;
  };
  nav: NavItem[];
  hero: {
    /** Small line above the name, in Japanese and English. */
    eyebrow: { ja: string; en: string };
    tagline: string;
    illustration: Illustration;
    primaryCta: { label: string; href: `#${string}` };
    secondaryCta: { label: string; href: `#${string}` };
    /**
     * Pressing the moon; `fullMoon` is the small note under it on full-moon nights, and
     * `harvestMoon` replaces it on the mid-autumn full moon (中秋の名月).
     */
    moon: Talkative & { fullMoon: Speech; harvestMoon: Speech };
    /** Pressing Yuriku in the window. */
    hello: Talkative;
    /**
     * What she says once per visit, soon after the page opens: a hint that things here answer
     * when touched.
     */
    greeting: Speech;
    /**
     * The tear-off day calendar (日めくり) hanging beside the window: the old month name, the
     * day, the weekday, the hour in words and the moon's name, from the visitor's own clock
     * (lib/tonight). `tear` is pressing it: the page tears away, and she has a word about it.
     */
    calendar: {
      /** 睦月 … 師走, January first. */
      months: Speech[];
      /** 日曜日 … 土曜日, Sunday first. */
      weekdays: Speech[];
      times: Record<TimeOfDay, Speech>;
      moons: Record<MoonName, Speech>;
      tear: Talkative;
    };
  };
  nameMeaning: SectionCopy & { parts: NamePart[] };
  profile: SectionCopy & {
    portrait: Illustration;
    /** Her title, shown small above the facts, in Japanese and English. */
    role: { ja: string; en: string };
    facts: ProfileFact[];
    motto: { text: string; translation?: string };
  };
  projects: SectionCopy & {
    /** Newest first. */
    items: Project[];
    /** How many cards show before the rest fold away under a "More projects" toggle. */
    shown: number;
  };
  works: SectionCopy & {
    links: ExternalLink[];
    /** Shown under the tanzaku during Tanabata, 1 to 7 July (lib/season). */
    tanabata: Speech;
  };
  footer: {
    farewell: string;
    farewellTranslation: string;
    links: SocialLink[];
    copyright: string;
    /** Pressing the footer's crescent: a star falls and this note appears beside the moon. */
    wish: { label: string; note: Speech };
    /** Seasonal greetings under the farewell: the last days of December, then 1 to 3 January. */
    seasons: { nenmatsu: Speech; shogatsu: Speech };
  };
  /** The 404 page. */
  notFound: {
    eyebrow: { ja: string; en: string };
    title: string;
    body: string;
    cta: string;
    /** She pops up a moment after the page opens, surprised to find someone lost, and stays. */
    cameo: Cameo;
  };
};

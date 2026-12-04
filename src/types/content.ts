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
};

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

/** Small interface strings (buttons, labels for assistive tech). */
export type UiCopy = {
  skipToContent: string;
  navLabel: string;
  opensInNewTab: string;
  lightbox: {
    dialogLabel: string;
    close: string;
    previous: string;
    next: string;
    /** e.g. "{current} of {total}" */
    counter: string;
    open: string;
  };
};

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
  };
  nameMeaning: SectionCopy & { parts: NamePart[] };
  profile: SectionCopy & {
    portrait: Illustration;
    role: string;
    facts: ProfileFact[];
    motto: { text: string; translation?: string };
  };
  gallery: SectionCopy & { items: Illustration[] };
  works: SectionCopy & { links: ExternalLink[] };
  footer: {
    farewell: string;
    farewellTranslation: string;
    links: ExternalLink[];
    copyright: string;
  };
};

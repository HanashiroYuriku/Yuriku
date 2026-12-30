# Hanashiro Yuriku · 花城優莉玖

The home of Hanashiro Yuriku, themed **花城の夕暮れ — "Flower Castle at Dusk"**: a dusk sky
over a white castle, drifting jasmine, and Yuriku stepping out of an arched castle window. It
is one page with anchor navigation: Hero, Name (名の由来), Profile, Projects, Works and Footer.

> **Status:** live at [yuriku.seleniasync.com](https://yuriku.seleniasync.com). Every section is finished, and the project list updates itself.
>
> **Using an AI agent?** This project includes an [AGENTS.md](AGENTS.md). Many agents read it by themselves. If yours does not, ask it: "Read AGENTS.md, then help me with this project."

## Technical Specifications

- **Language:** [TypeScript](https://www.typescriptlang.org/) (strict)
- **Framework:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/), with the design tokens in `globals.css`
- **Fonts and images:** `next/font` with a self-hosted Japanese subset, `next/image` (AVIF and WebP)
- **Code Quality:** ESLint, Prettier with Tailwind class sorting
- **Deployment:** Vercel, with no extra configuration
- **CI:** GitHub Actions copies the shared project list every three hours

## Features

1. **Real moon:** the hero moon, the day calendar and the browser tab icon follow tonight's actual phase.
2. **Sky by the visitor's clock:** at night the sky deepens and the castle windows light up.
3. **Seasons:** the view through the window, the petals and the greetings change with the Japanese year.
4. **Yuriku talks:** she answers in a speech bubble when the moon, a seal, a lantern or she herself is pressed.
5. **Furigana on hover:** project cards and wishes show how their kanji are read.
6. **One project list:** the projects come from the file that the GitHub profile and the portfolio use too.
7. **Accessible:** everything that can be pressed works with the keyboard and a screen reader, and motion stops under `prefers-reduced-motion`.
8. **Handmade ornaments:** all SVG drawings are original.

Every hidden detail (what answers when pressed, what changes by date) is listed in
[docs/EASTER-EGGS.md](docs/EASTER-EGGS.md).

## Project Structure

```text
hanashiro-yuriku/
├── .github/workflows/     # Sync projects
├── docs/                  # Design guide and easter eggs
├── public/images/yuriku/  # Illustrations
├── scripts/               # Cut-out, OG portrait, Japanese font subset, project sync
├── src/
│   ├── app/               # Page, metadata, icon, OG image, sitemap, 404
│   ├── assets/            # Fonts
│   ├── components/        # sections/, ui/ and ornaments/
│   ├── content/           # All copy and the project list
│   ├── lib/               # Moon, seasons, speech, structured data
│   └── types/             # Types of the content
└── AGENTS.md              # Guide for AI agents
```

| What                                                   | Where                                                                                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| All copy, links, profile                               | `src/content/site.ts` (typed by `src/types/content.ts`)                                                                                                |
| Illustrations                                          | `public/images/yuriku/`                                                                                                                                |
| Design tokens (colours, fonts, radii, shadows, motion) | `src/app/globals.css` (`@theme` block)                                                                                                                 |
| Page sections                                          | `src/components/sections/`                                                                                                                             |
| Small reusable pieces                                  | `src/components/ui/` (Button, WashiSheet, NavList, SectionHeading, Seal, TalkingSeal, Reveal)                                                          |
| SVG ornaments                                          | `src/components/ornaments/` (Jasmine, JasmineVine, JasmineKamon, CrestTile, Moon, NameScenes, NightLife, PaperFilters, Petals, Skyline, Stars, Motifs) |
| Metadata, favicon, OG image                            | `src/app/layout.tsx`, `src/app/icon.svg`, `src/app/opengraph-image.tsx`                                                                                |
| Structured data (JSON-LD Person and WebSite)           | `src/lib/structured-data.ts`, rendered in `src/app/page.tsx`                                                                                           |
| Helper scripts                                         | `scripts/` (cut-out, OG portrait, Japanese font subset)                                                                                                |

Components never contain copy. To change any text or link, edit `src/content/site.ts`.
The site's address, `https://yuriku.seleniasync.com`, lives in `meta.url`; metadata, the
sitemap, robots.txt and the structured data all use it. The structured data lists every link
in Works and the footer as the same person's profiles (`sameAs`). On Vercel, add that domain
under Project → Settings → Domains.

**The theme, colours, type, paper pieces and motion rules are in
[docs/DESIGN.md](docs/DESIGN.md).** Read it before changing anything visual.

## Getting Started

**Prerequisites:** Node.js 20.9 or newer.

```bash
git clone https://github.com/HanashiroYuriku/Yuriku.git
cd Yuriku
npm install
npm run dev          # http://localhost:3000
```

No environment variables are needed.

## Changing the Content

### Add or change a project

Not in this repository. The personal projects live in one file, `projects.json` in the
[GitHub profile repository](https://github.com/HanashiroYuriku/HanashiroYuriku), shared by the
profile README, dionisius.seleniasync.com and this site. The "Sync projects" workflow copies it
to `src/content/projects.json` every three hours; to sync right away, run that workflow from the
Actions tab, or `node scripts/sync-projects.mjs` locally. `src/content/projects.ts` turns the
list into cards.

The page groups the cards by status (Maintained, Finished, Ongoing, On hold; see `STATUS_ORDER`
in `src/components/sections/Projects.tsx`), newest first within each group. A project without a
`url` gets no repository link.

Cards are numbered with formal kanji numerals (壱, 弐, 参 … 拾壱) automatically. The first
`projects.shown` cards (9) are always visible; the rest fold away under "More projects".

### Add a new illustration

1. Put the file in `public/images/yuriku/`, e.g. `public/images/yuriku/summer-yukata.webp`.
   WebP, PNG or JPEG all work. A white or light background blends best, because pictures
   are multiplied onto the paper texture.
2. Import it at the top of `src/content/site.ts`:
   ```ts
   import summerYukata from "../../public/images/yuriku/summer-yukata.webp";
   ```
   The static import gives Next.js the size and a blur placeholder automatically.
3. Add an entry to `illustrations` and use it, for example as `profile.portrait`:
   ```ts
   summerYukata: {
     id: "summer-yukata",
     src: summerYukata,
     alt: "Describe what is in the picture for someone who cannot see it.",
     caption: "Summer yukata",
   },
   ```

Next.js serves resized AVIF/WebP versions on demand; the files in `public/` stay untouched.

### The hero cut-out

The hero shows Yuriku without a background, so she can rise above the window arch. To use
another illustration there, make a transparent copy and point `hero.illustration` at it:

```bash
npm run cutout -- public/images/yuriku/summer-yukata.webp
# writes public/images/yuriku/summer-yukata-cutout.webp; the original is untouched
```

The script removes the white background connected to the image border and softens the
edge so no white halo shows on the dusk sky. A PNG that already has transparency works
too, and is better still.

If you change the hero cut-out, run `npm run og:portrait` to refresh the JPEG copy used by the
Open Graph image. The OG renderer cannot read WebP.

### Japanese font

Kanji and kana use a self-hosted Noto Serif JP subset (`src/assets/fonts/`). It holds only
the characters that appear in `src/`, which keeps it at about 36 KB per weight instead of the
~70 KB of render-blocking CSS the full Google font needs. **After adding new kanji or kana
to the content, run `npm run fonts:jp`** to regenerate the subset. Until then, new
characters still render, in the visitor's system Mincho font.

## The Moon and the Sky

- **Real phase.** The hero moon shows tonight's actual phase, worked out in the visitor's
  browser (`src/lib/moon.ts`). On a full moon a small 「今宵は満月」 appears beneath it.
- **The day calendar (日めくり).** A tear-off pad hangs in the window's upper right corner:
  the old month name (師走), the day, the weekday (red on Sundays, blue on Saturdays), and the
  hour in words with the moon's traditional name (宵・三日月), all from the visitor's clock.
  Pressing it tears the page away, and Yuriku points out it is still today. Its words live in
  `hero.calendar`; the rules (which hours are 宵, which moon age is 十三夜) are in
  `src/lib/tonight.ts`, which the moon and the favicon share.
- **Greeting.** Soon after the page opens, once per tab session, Yuriku says hello and hints
  that things here answer when touched (`hero.greeting`).
- **Favicon.** Once the page is open, the tab icon becomes tonight's moon in its phase. The
  jasmine crest in `src/app/icon.svg` stays the icon for bookmarks and search results.
- **Furigana.** Hovering a project card or a tanzaku (or tabbing into it) shows the reading of
  its kanji above it: いち for 壱, くら for 庫. Tanzaku readings are `kanjiReading` in
  `works.links`; card numbers read themselves.
- **Night.** Between 19:00 and 05:00 on the visitor's clock the hero sky deepens, the moon
  glows brighter and the castle windows light up. A tiny script in `src/app/layout.tsx`
  decides this before the first paint, so there is no flash.
- **She talks.** Pressing the moon scatters jasmine petals and Yuriku bounces and says
  「月、めっちゃ綺麗ねー！笑」 in her speech bubble; pressing Yuriku herself makes her say
  「やっほー、ゆりくだよ！」. Pressing the 花城 seal (beside the motto, and in the footer)
  stamps it down and she answers in a bubble beside that seal. Anything can make her speak
  through `speak(line, at)` in `src/lib/speech.ts`; only one bubble shows at a time, the
  latest line, beside whatever was pressed. All of these work with the keyboard (Tab, then
  Enter) and are read out by screen readers. The words live in `hero.moon`, `hero.hello`
  and `ui.seal` in `src/content/site.ts`; run `npm run fonts:jp` after changing them.
- **Footer and 404.** The footer closes at night under a young crescent, with fireflies,
  shooting stars and low mist. Pressing the crescent drops a falling star and a fading
  「願い事を… make a wish」 note (the words are in `footer.wish`). The Instagram, TikTok
  and email links hang as paper lanterns (`footer.links`; the email one opens the mail app). `src/app/not-found.tsx` is a themed "path
  that has not bloomed yet" page, where Yuriku pops up a moment after it opens, surprised to find
  someone lost (`notFound.cameo`).
- **Seasons.** The visitor's calendar marks four moments of the Japanese year
  (`src/lib/season.ts`): 花見 (25 March – 10 April) turns the petals to cherry blossom; 七夕
  (1–7 July) brightens the tanzaku's glow and adds a note under them; on a full moon between 7 September
  and 8 October the moon's note reads 「中秋の名月」; and the footer wishes 「よいお年を」 from
  28 December, then 「あけましておめでとう」 on 1–3 January. The words live in
  `hero.moon.harvestMoon`, `works.tanabata` and `footer.seasons`.
- **Previewing.** Add `?moon=0.5` (0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter),
  `?time=night` or `?time=dusk`, and/or `?date=07-07` (or `?date=2026-12-31`) to the URL to
  see other phases, skies and seasons.

## Development

| Command                                   | Purpose                                      |
| ----------------------------------------- | -------------------------------------------- |
| `npm run dev`                             | Development server                           |
| `npm run build` → `npm start`             | Production build, then run it                |
| `npm run lint`                            | ESLint                                       |
| `npm run format` / `npm run format:check` | Prettier                                     |
| `npm run fonts:jp`                        | Rebuild the Japanese font subset             |
| `npm run cutout -- <picture>`             | Make a transparent copy of an illustration   |
| `npm run og:portrait`                     | Refresh the portrait of the Open Graph image |
| `node scripts/sync-projects.mjs`          | Copy the shared project list now             |

- Motion (petals, window float, star twinkle, moon halo and cloud, scroll reveals) is CSS only and
  switches off under `prefers-reduced-motion`.
- The small TTF files in `src/assets/og-fonts/` are subsets of Noto Serif JP, Cormorant
  Garamond and Inter (SIL Open Font License), used only to draw the OG image at build time.
- All ornaments are original SVG drawn for this site.

### Pre-Push Checklist

Before committing and pushing, run the verification suite locally:

```bash
# 1. Format the code
npm run format

# 2. Check the code
npm run lint

# 3. Make sure the production build works
npm run build
```

## Known Limitations

- There are no automated tests.
- New kanji and kana show in the visitor's system font until `npm run fonts:jp` has run.
- The moon, the sky and the seasons follow the visitor's clock, so a wrong clock shows a wrong sky.

## License

© Hanashiro Yuriku. All rights reserved. The code is public to read; the character, artwork and texts
may not be reused without permission.

## Credits & Acknowledgements

- **Hanashiro Yuriku** — designer. The persona, the concept and the art direction of this
  site.
- **Claude** (Anthropic) — companion. Helped turn the design into code, step by step.
- **Yuriku & Agents** — personal AI team, powered by Claude. Tokiha (Application Maintainer)
  checks this README against the shared format, and its entry in the shared project list.

**Disclaimer:** _Hanashiro Yuriku is an original character. This is a personal project and is not
affiliated with any game, anime or company._

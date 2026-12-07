# Hanashiro Yuriku · 花城優莉玖

The home of Hanashiro Yuriku, themed **花城の夕暮れ — "Flower Castle at Dusk"**: a dusk sky
over a white castle, drifting jasmine, and Yuriku stepping out of an arched castle window. It
is one page with anchor navigation: Hero, Name (名の由来), Profile, Projects, Works and Footer.

Built with Next.js (App Router, TypeScript strict), Tailwind CSS v4, `next/font` and
`next/image`. It deploys to Vercel with no extra configuration.

**The theme, colours, type, paper pieces and motion rules are in
[docs/DESIGN.md](docs/DESIGN.md).** Read it before changing anything visual. Every hidden
detail (what answers when pressed, what changes by date) is listed in
[docs/EASTER-EGGS.md](docs/EASTER-EGGS.md).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint         # ESLint (Next.js config)
npm run build        # production build; run lint and build before every commit
npm run format       # Prettier (with Tailwind class sorting)
```

Node 20 or newer.

## Where things live

| What                                                   | Where                                                                                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| All copy, links, profile, projects                     | `src/content/site.ts` (typed by `src/types/content.ts`)                                                                                                |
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

## Add a project

Add an entry at the top of `projects.items` in `src/content/site.ts` (newest first). The page
groups the cards by status (Maintained, Finished, Ongoing, On hold; see `STATUS_ORDER` in
`src/components/sections/Projects.tsx`) and keeps this order within each group. Only
`title`, `summary` and `tags` are required; the rest appear when present:

```ts
{
  id: "ayaka",
  title: "Ayaka",
  subtitle: "Go backend template",
  category: "Yuriku's Project",
  summary: "One or two sentences: what it is and why it matters.",
  role: "Backend",
  date: "April 2026",
  status: "Maintained",
  tags: ["Go", "PostgreSQL"],
  features: ["Hexagonal architecture", "JWT authentication"], // folded under "Highlights"
  license: "MIT License",
  links: [{ label: "Repository", href: `${GITHUB_URL}/ayaka` }],
  // image: { src: someStaticImport, alt: "…" },   // optional cover
},
```

Cards are numbered with formal kanji numerals (壱, 弐, 参 … 拾壱) automatically. The first
`projects.shown` cards (9) are always visible; the rest fold away under "More projects".

## Add a new illustration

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

## Japanese font

Kanji and kana use a self-hosted Noto Serif JP subset (`src/assets/fonts/`). It holds only
the characters that appear in `src/`, which keeps it at about 36 KB per weight instead of the
~70 KB of render-blocking CSS the full Google font needs. **After adding new kanji or kana
to the content, run `npm run fonts:jp`** to regenerate the subset. Until then, new
characters still render, in the visitor's system Mincho font.

## The moon and the sky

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

## Notes

- Motion (petals, window float, star twinkle, moon halo and cloud, scroll reveals) is CSS only and
  switches off under `prefers-reduced-motion`.
- The small TTF files in `src/assets/og-fonts/` are subsets of Noto Serif JP, Cormorant
  Garamond and Inter (SIL Open Font License), used only to draw the OG image at build time.
- All ornaments are original SVG drawn for this site.

## Credits

- **Hanashiro Yuriku** — designer. The persona, the concept and the art direction of this
  site.
- **Claude** (Anthropic) — companion. Helped turn the design into code, step by step.

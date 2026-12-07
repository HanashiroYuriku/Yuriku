# Design guide · 花城の夕暮れ "Flower Castle at Dusk"

How the site looks and why, so new work fits in. For running the project and adding content,
see the [README](../README.md).

## The idea in one paragraph

The page is one evening. It opens at dusk over a white castle (花城, "flower castle") with
jasmine (莉) drifting past, and Yuriku stepping out of an arched window. As you scroll, the
day's work is laid out on **washi paper** (Name, Profile, Projects), then the sky darkens
into **evening**, where the links hang as **tanzaku** wishes on a bamboo branch (Works), and
the page closes at **night** under a young crescent with fireflies and paper lanterns
(Footer). Everything is hand-made in feel: torn paper edges, washi tape, ink stamps,
handwriting. Nothing is glossy.

The name gives the motifs:

| Kanji | Reading   | Meaning             | Motif on the site                       |
| ----- | --------- | ------------------- | --------------------------------------- |
| 花城  | Hanashiro | flower castle       | castle roofs, the red 花城 seal         |
| 優    | Yu        | grace, gentleness   | a ribbon / crane                        |
| 莉    | Ri        | jasmine             | jasmine flowers, the jasmine crest (紋) |
| 玖    | Ku        | a black jewel; nine | the hexagonal crest tile, amethyst      |

## The scroll, top to bottom

| Section  | Time of day        | Surface                                 | Key pieces                                                                                                                                                                      |
| -------- | ------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero     | dusk (night 19–05) | sky gradient, castle skyline            | real moon phase, arched bamboo-framed window (bamboo lattice) looking out on hills, the castle, a moon and birds (`WindowView`, `WindowFrame`), washi button + handwritten link |
| Name     | late afternoon     | paper, fading in from the hero's mist   | four cards, each with a tinted wash and a faint scene (castle, crane, jasmine, jewel)                                                                                           |
| Profile  | —                  | one large washi sheet                   | role 「花城の城主 · Keeper of The Castle」, facts, portrait                                                                                                                     |
| Projects | —                  | paper cards, tilted, held by washi tape | kanji numbers (壱 弐 参…), omikuji-style status stamps, handwritten titles, the 花城 seal at the foot                                                                           |
| (fall)   | sunset → evening   | `.dusk-fall` gradient                   | eased in OKLab so it never shows a band or a bend; stars come out as it darkens, first the 一番星                                                                               |
| Works    | evening            | dusk → twilight → night                 | tanzaku on strings from a bamboo branch, swaying; the first few fireflies, faint and clear of the tanzaku                                                                       |
| Footer   | night              | night → deeper night, low mist          | crescent moon (press it: a star falls, 「願い事を…」), fireflies, shooting stars, lanterns (提灯)                                                                               |

Section headings share one shape (`SectionHeading`): a big faint kanji behind, a small
「kanji · EYEBROW」 line, a Cormorant title, and the **torii with jasmine** as the divider.

## Colour

All colours are tokens in the `@theme` block of `src/app/globals.css`. Use them by name
(`bg-twilight`, `text-jade-deep`); add a new token rather than a loose hex where a colour will
be reused.

- **Sky** (dark to light): `night` `twilight` `dusk` `violet` `lavender` `horizon-pink` `horizon-gold`.
- **Paper and ink:** `jasmine` (the page's paper), `mist` (lavender-tinted paper), `ink`, `ink-soft`.
- **Accents:** `jade` family (leaves, small text: `jade-deep`), `amethyst` family (the jewel, 玖),
  `gold` (crests, rules; small text on paper: `gold-deep`).
- **`seal`** red is **only** for the 花城 seal and the "finished" stamp. Do not use it as a
  general accent.
- **`thread`** is red cord, a brighter scarlet than the seal (a nod to the red string of
  fate, 赤い糸): every string something hangs on (the day calendar, the tanzaku, the
  lanterns) and the red of the mizuhiki knots. Use it for cords only.

Contrast is WCAG AA everywhere. The `-deep` variants exist for small text on paper; plain
`jade`/`gold` are for shapes and large text only.

Status stamps: ongoing `jade-deep` 進行 · maintained `violet` 保守 · finished `seal` 完了 ·
on hold indigo `#46549a` 休止.

## Type

| Token          | Font                               | Use                                                                                  |
| -------------- | ---------------------------------- | ------------------------------------------------------------------------------------ |
| `font-display` | Cormorant Garamond                 | titles, the farewell translation, italics                                            |
| `font-sans`    | Inter                              | body text, labels                                                                    |
| `font-mincho`  | Noto Serif JP (self-hosted subset) | every kanji and kana                                                                 |
| `font-hand`    | Segoe Script → Kalam               | anything "written by hand": project titles, buttons, notes, lanterns, tanzaku labels |

- **Segoe Script ships only with Windows.** On macOS, Linux and phones the hand font falls back
  to **Kalam** (loaded by `next/font`, `preload: false`). Both are fine; check both when
  sizing something tight.
- Japanese text gets `lang="ja"`. After adding any new kanji or kana, run `npm run fonts:jp`.
- Eyebrows are small caps-tracked uppercase in Inter; Japanese lines are spaced with
  `tracking-[0.3em]`.

## The paper system

| Piece                   | Where it lives                              | What it is                                                                                         |
| ----------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `WashiSheet`            | `src/components/ui/WashiSheet.tsx`          | a sheet of washi behind any content; colour via `--sheet`, torn edge via the `washi-deckle` filter |
| `.washi-tape`           | `globals.css`                               | a strip of tape with zigzag cut ends (cards, header links)                                         |
| `.washi-slip`           | `globals.css`                               | a small slip with a finer torn edge (`washi-deckle-fine`), used by the primary button              |
| `PaperFilters`          | `src/components/ornaments/PaperFilters.tsx` | the SVG filters, rendered once in the layout                                                       |
| `Seal`                  | `src/components/ui/Seal.tsx`                | the red 花城 seal (落款); `TalkingSeal` is the pressable one                                       |
| `CrestTile` / `HexTile` | `src/components/ornaments/CrestTile.tsx`    | the jasmine crest in a hexagon (night or soft tone); replaced every "gem" icon                     |
| `JasmineKamon`          | `src/components/ornaments/JasmineKamon.tsx` | the crest itself: logo, footer, small marks                                                        |
| `MizuhikiTie`           | `src/components/ornaments/Mizuhiki.tsx`     | a red-and-gold mizuhiki cord in an awaji knot (あわじ結び), laid across the seam between sections  |

Rules of thumb: paper things **tilt a little** (`rotate-(--tilt)`) and **straighten on
hover**; nothing on paper has a hard drop shadow or rounded-full pill shape; links on paper
get a **wavy underline**, not a solid one.

On a paper card there are only **two voices**: handwriting (`font-hand`) for what Yuriku
wrote, meaning the title and the actions (Repository, Highlights), and plain Inter in sentence
case for the typed facts (kind and date, subtitle, summary, tags, the word under a stamp).
Kanji stay in Mincho. No tracked uppercase on cards; that style belongs to section eyebrows.

## Motion

- CSS only, and only `transform` and `opacity`, so it stays cheap.
- Everything stops under `prefers-reduced-motion` (see the end of `globals.css`); decorative
  extras such as falling stars and petal bursts are hidden entirely there.
- Shared classes: `.sway` (tanzaku, lanterns), `.twinkle`, `.firefly`, `.shooting-star`,
  `.night-fog`, `.petal`, `animate-rise`, `animate-float`. Reuse them before adding new keyframes.
- Easing: `ease-(--ease-soft)` for UI, `--ease-petal` for drifting things.

## Time, moon and seasons

The page follows the visitor's own clock and calendar: the sky deepens at night (19:00–05:00),
the hero moon shows tonight's real phase, a tear-off day calendar (日めくり) by the window names
the month, day, hour and moon in the old way (師走 / 4 / 宵・三日月), the tab icon is tonight's
moon, and a few
seasonal moments appear on their days (see `src/lib/tonight.ts`, `src/lib/season.ts` and the
README). Anything that depends on the visitor's clock is unknown on the server: hold its
space while it is empty, so nothing shifts when it fills in. Rules for adding a season:

- It is decided **before first paint** (`<html data-season>`), and shown with CSS, so there
  is no flash and no extra JavaScript. Notes use `.season-note` with `data-season-note`.
- The four seasons (四季, by month) are a second attribute, `<html data-kisetsu>`, so they run
  alongside the moments that fall inside them. Only the view through the hero window follows
  them: a `wv-kisetsu wv-<season>` layer in `WindowView`, a few quiet particles at most.
- Keep it a light touch: one change of colour or glow, and at most one short note. The page
  must look complete on every ordinary day.
- Japanese text in a note needs `npm run fonts:jp`.

## Interaction and speech

Yuriku "talks" through one speech bubble at a time: `speak(line, at)` in `src/lib/speech.ts`.
The hero moon, Yuriku herself and the 花城 seals speak. The footer moon deliberately does
**not** (Yuriku is far above by then); it shows its own fading note instead. Everything
pressable is a real `<button>` or `<a>`, works with the keyboard and has a visible focus ring.

## Conventions

- **No copy in components.** All text and links are in `src/content/site.ts`, typed by
  `src/types/content.ts`.
- All ornaments are original SVG drawn for this site; keep it that way (no icon packs, no
  traced art).
- Before every commit: `npm run lint` and `npm run build` must pass. Prettier sorts Tailwind
  classes, so class order in the source may differ from what you typed.
- Check new work at 1440, 768 and 360 px wide, with no horizontal overflow.

## Performance notes

Measured with Chrome traces while scrolling the whole page on a 360 px, 2× screen:

- **The paper filters are cheap.** Turning off every `washi-deckle` filter made no measurable
  difference to paint or raster time, so paper can be added freely.
- **What costs is the number of animated elements**, not their kind: on every frame of a
  scroll Chrome touches each running animation, even ones far off screen. Every section below
  the hero (Name, Profile, Projects, the Works container, footer) carries `.skip-offscreen`
  (`content-visibility: auto`), which skips its style and layout while away: the first render
  of a phone went from a 939 ms task to 399 ms (4× CPU throttle). Use it only on boxes that
  already clip their overflow, and give each one `--est-height`, its measured height
  **without padding** at each breakpoint, so the scrollbar and nav jumps stay put. Projects
  changes height with the screen width, so a first jump past it (to Works) can land up to
  ~50 px off; measure again when a section grows a lot. **Never on the hero**: it is on
  screen at load, and the first paint would use the height guess, making the page below jump
  (a 0.07 layout shift at 768 px when it was tried).
- Before adding a new looping animation, prefer fewer, larger moving things over many small
  ones.
- LCP is the hero cut-out (about 1.2 s unthrottled). Fonts: Inter, Cormorant, and the two
  Japanese subsets (about 37 KB each); Kalam loads only where Segoe Script is missing.

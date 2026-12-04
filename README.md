# Hanashiro Yuriku · 花城優莉玖

The home of Hanashiro Yuriku, themed **花城の夕暮れ — "Flower Castle at Dusk"**: a dusk sky
over a white castle, drifting jasmine, and the Yuriku illustrations. It is one page with
anchor navigation: Hero, Name (名の由来), Profile, Gallery, Works and Footer.

Built with Next.js (App Router, TypeScript strict), Tailwind CSS v4, `next/font` and
`next/image`. It deploys to Vercel with no extra configuration.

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

| What                                                   | Where                                                                                      |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| All copy, links, profile, gallery list                 | `src/content/site.ts` (typed by `src/types/content.ts`)                                    |
| Illustrations                                          | `public/images/yuriku/`                                                                    |
| Design tokens (colours, fonts, radii, shadows, motion) | `src/app/globals.css` (`@theme` block)                                                     |
| Page sections                                          | `src/components/sections/`                                                                 |
| Small reusable pieces                                  | `src/components/ui/` (Button, Card, SectionHeading, Seal, Lightbox, Reveal)                |
| SVG ornaments                                          | `src/components/ornaments/` (Jasmine, JasmineKamon, Jewel, Petals, Skyline, Stars, Motifs) |
| Metadata, favicon, OG image                            | `src/app/layout.tsx`, `src/app/icon.svg`, `src/app/opengraph-image.tsx`                    |

Components never contain copy. To change any text or link, edit `src/content/site.ts`.
Text marked `[Placeholder]` is waiting for you to replace it. That covers the likes,
dislikes, birthday, the motto and `meta.url`. On Vercel, the production domain is picked
up automatically from `VERCEL_PROJECT_PRODUCTION_URL`.

## Add a new illustration

1. Put the file in `public/images/yuriku/`, e.g. `public/images/yuriku/summer-yukata.webp`.
   WebP, PNG or JPEG all work. A white or light background blends best, because pictures
   are multiplied onto the paper texture.
2. Import it at the top of `src/content/site.ts`:
   ```ts
   import summerYukata from "../../public/images/yuriku/summer-yukata.webp";
   ```
   The static import gives Next.js the size and a blur placeholder automatically.
3. Add an entry to `illustrations`, and reference it in `gallery.items`. To use it
   instead, set it as `hero.illustration` or `profile.portrait`:
   ```ts
   summerYukata: {
     id: "summer-yukata",
     src: summerYukata,
     alt: "Describe what is in the picture for someone who cannot see it.",
     caption: "Summer yukata",
   },
   ```

Next.js serves resized AVIF/WebP versions on demand; the files in `public/` stay untouched.

If you change the portrait, run `npm run og:portrait` to refresh the JPEG copy used by the
Open Graph image. The OG renderer cannot read WebP.

## Japanese font

Kanji and kana use a self-hosted Noto Serif JP subset (`src/assets/fonts/`). It holds only
the characters that appear in `src/`, which keeps it at about 16 KB per weight instead of the
~70 KB of render-blocking CSS the full Google font needs. **After adding new kanji or kana
to the content, run `npm run fonts:jp`** to regenerate the subset. Until then, new
characters still render, in the visitor's system Mincho font.

## Notes

- Motion (petals, jewel glint, window float, lamp flicker, scroll reveals) is CSS only and
  switches off under `prefers-reduced-motion`.
- The small TTF files in `src/assets/og-fonts/` are subsets of Noto Serif JP, Cormorant
  Garamond and Inter (SIL Open Font License), used only to draw the OG image at build time.
- All ornaments are original SVG drawn for this site.

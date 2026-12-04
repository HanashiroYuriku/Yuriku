# Easter eggs and quiet details

Everything on the site that only shows itself when pressed, hovered, or on the right day. Keep
this list up to date when one is added or removed. Words live in `src/content/site.ts`; after
changing any Japanese, run `npm run fonts:jp`.

## On arrival

About a second after she first comes well into view (straight away on a wide screen; on a
phone, once the visitor scrolls down to her window), Yuriku says 「いらっしゃい！いろいろ触ってみてね〜」
(_Welcome! Go on, poke around~_): the one hint that things here answer when touched. Once per
browser-tab session (`sessionStorage`, key `yuriku-greeted`). Words: `hero.greeting`; logic: `SayHello.tsx`. To see it again, open a
new tab.

## Press it

| Where                                 | What happens                                                                                                                      | Words in `site.ts`   |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Hero moon                             | jasmine petals burst; Yuriku says 「月、めっちゃ綺麗ねー！笑」 in her bubble                                                      | `hero.moon.speech`   |
| Yuriku in the window                  | she bounces and says 「やっほー、ゆりくだよ！」                                                                                   | `hero.hello.speech`  |
| Red knot under the window's crest     | the red string is tugged: a glow runs along it, and she says 「運命の赤い糸…なんてね、笑」                                        | `hero.thread.speech` |
| Day calendar (日めくり) by the window | today's page curls up at the corner, tears off and falls; underneath is the same day, and she says 「ちょっと！まだ今日だよ〜笑」 | `hero.calendar.tear` |
| 花城 seal beside the motto (Profile)  | it stamps down; she answers 「ぽんっ！花城の印、押しといたよ〜」 beside it                                                        | `ui.seal.speech`     |
| 花城 seal in the footer               | the same, with the bubble beside the footer seal                                                                                  | `ui.seal.speech`     |
| Footer crescent                       | a star falls and 「願い事を… make a wish」 is written, then fades (no bubble)                                                     | `footer.wish`        |

All of them are real buttons: Tab to them, then Enter. Screen readers read the words.

## Hover or focus it

- **Header crest** turns a sixth of a circle; **project numbers'** ink rings and the **Name
  cards'** motifs turn a little.
- **Header links** get a strip of washi tape; it stays under the section in view.
- **Furigana:** hovering a project card or a tanzaku (or tabbing into it) shows its kanji's
  reading above it: 壱 いち, 拾参 じゅうさん, 庫 くら, 履 り. Tanzaku readings are
  `works.links[].kanjiReading`.
- **Paper** lifts and straightens: project cards, tanzaku, the hero's washi button.
- **Day calendar:** its bottom corner curls up, inviting a tear.

## By the visitor's clock and calendar

| When                     | What                                                                                                                        | Where it is decided                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| always                   | the hero moon is tonight's real phase                                                                                       | `src/lib/moon.ts`, `tonight.ts`       |
| always                   | the day calendar (日めくり) beside the window: 師走 / 4 / 金曜日 / 宵・三日月; the day is red on Sundays, blue on Saturdays | `src/lib/tonight.ts`, `hero.calendar` |
| always                   | the browser tab icon is tonight's moon                                                                                      | `MoonFavicon.tsx`                     |
| 19:00–05:00              | the hero sky deepens, the moon glows brighter, castle windows light up                                                      | boot script in `layout.tsx`           |
| full moon                | 「今宵は満月」 under the hero moon                                                                                          | `hero.moon.fullMoon`                  |
| full moon, 7 Sep – 8 Oct | 「中秋の名月」 instead                                                                                                      | `hero.moon.harvestMoon`               |
| 25 Mar – 10 Apr (花見)   | the falling petals turn cherry-blossom pink                                                                                 | `src/lib/season.ts`                   |
| 1 – 7 Jul (七夕)         | the tanzaku glow brighter (they always glow a little) and 「七夕」 appears under them                                       | `works.tanabata`                      |
| 28 – 31 Dec (年末)       | 「よいお年を」 in the footer                                                                                                | `footer.seasons.nenmatsu`             |
| 1 – 3 Jan (正月)         | 「あけましておめでとう」 in the footer                                                                                      | `footer.seasons.shogatsu`             |

## While scrolling

**The red string of fate (運命の赤い糸):** knotted under the crest on Yuriku's window sill,
it falls, lies loose over the castle and runs down the left margin as a twisted cord, drawing itself a little
ahead of the visitor as they scroll, and ends in a bow beside the footer lanterns (the way to
reach her). The strings the day calendar, the tanzaku and the lanterns hang on are the same
red. `src/components/ornaments/RedThread.tsx`.

## Always moving, never pressed

Petals drifting through the hero; twinkling stars; the evening star; the cloud's wisps
drifting to and fro across the moon, each its own way and pace; tanzaku and lanterns swaying; fireflies, shooting stars and low mist in the footer. All
stop under `prefers-reduced-motion`.

## For checking (not for visitors)

Add to the URL, alone or together:

- `?date=07-07` or `?date=2026-12-31`: pretend it is that day (seasons, calendar, moon).
- `?moon=0.5`: force the phase (0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter).
- `?time=night` or `?time=dusk`: force the sky.

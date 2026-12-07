/**
 * Moments of the Japanese year the site marks, by the visitor's own calendar, alongside the
 * real moon phase and the time of day. Each is a span of month-days, inclusive.
 *
 * The page learns the season before first paint (see SEASON_SCRIPT, run in layout.tsx), which
 * sets `<html data-season="…">`; CSS then shows that season's notes and touches. Add
 * `?date=07-07` or `?date=2026-12-31` to the URL to preview another day.
 */
export const SEASONS = [
  { id: "hanami", from: [3, 25], to: [4, 10] }, // 花見: cherry blossom, the petals turn pink
  { id: "tanabata", from: [7, 1], to: [7, 7] }, // 七夕: the tanzaku glow
  { id: "nenmatsu", from: [12, 28], to: [12, 31] }, // 年末: よいお年を in the footer
  { id: "shogatsu", from: [1, 1], to: [1, 3] }, // 正月: あけましておめでとう in the footer
] as const;

export type SeasonId = (typeof SEASONS)[number]["id"];

/** 中秋の名月 falls on a full moon in this span (the 15th night of the 8th lunar month). */
const HARVEST_MOON = { from: 907, to: 1008 };

const monthDay = (d: Date) => (d.getMonth() + 1) * 100 + d.getDate();

/** Today in the browser, or the day in `?date=MM-DD` / `?date=YYYY-MM-DD` when previewing. */
export function today(): Date {
  const now = new Date();
  const forced = new URLSearchParams(window.location.search).get("date") ?? "";
  const m = /^(?:(\d{4})-)?(\d{2})-(\d{2})$/.exec(forced);
  if (!m) return now;
  return new Date(m[1] ? Number(m[1]) : now.getFullYear(), Number(m[2]) - 1, Number(m[3]), 21);
}

/** Whether a full moon on this day is the harvest moon. */
export function isHarvestMoonSeason(d: Date): boolean {
  const md = monthDay(d);
  return md >= HARVEST_MOON.from && md <= HARVEST_MOON.to;
}

/**
 * The four seasons (四季) of the Japanese year, by month, January first: the view through
 * Yuriku's window follows them (`<html data-kisetsu="…">`). They run alongside the moments
 * above, which fall inside them (花見 in spring, 年末 in winter).
 */
export const KISETSU = [
  "fuyu",
  "fuyu",
  "haru",
  "haru",
  "haru",
  "natsu",
  "natsu",
  "natsu",
  "aki",
  "aki",
  "aki",
  "fuyu",
] as const;

/** The same rules as a tiny inline script for before first paint (no imports there). */
const spans = SEASONS.map((s) => [s.id, s.from[0] * 100 + s.from[1], s.to[0] * 100 + s.to[1]]);
export const SEASON_SCRIPT = `(function(){var q=new URLSearchParams(location.search).get('date')||'',m=/^(?:(\\d{4})-)?(\\d{2})-(\\d{2})$/.exec(q),d=m?new Date(2000,m[2]-1,+m[3]):new Date(),md=(d.getMonth()+1)*100+d.getDate(),S=${JSON.stringify(spans)},h=document.documentElement;h.dataset.kisetsu=${JSON.stringify(KISETSU)}[d.getMonth()];for(var i=0;i<S.length;i++)if(md>=S[i][1]&&md<=S[i][2])h.dataset.season=S[i][0];})();`;

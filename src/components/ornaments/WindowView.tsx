import type { CSSProperties } from "react";
import { hall, keep } from "./Skyline";

/*
 * The view through Yuriku's window in the hero: sky, a moon of its own, a few birds, layered
 * hills with the white castle (花城) on one of them, and evening mist at the sill, behind a
 * light wooden lattice (格子). It is drawn at the window's own shape (3 : 4.35) and only fills
 * it; Yuriku stands in front.
 *
 * Its colours are CSS variables (`.window-view` in globals.css): dusk by day, deep blue with
 * stars and lit castle windows at night, following html[data-time] like the hero sky.
 *
 * It also follows the seasons (html[data-kisetsu], see lib/season): each season's touches are
 * a `wv-kisetsu wv-<season>` layer, shown only in its season.
 */

const W = 300;
const H = 435;

const castle = keep(44, 300, 44, 11, [
  { body: 30, bodyH: 13, roofW: 46, roofH: 9 },
  { body: 22, bodyH: 11, roofW: 34, roofH: 8 },
  { body: 14, bodyH: 9, roofW: 24, roofH: 7 },
]);

const STARS: Array<[number, number, number]> = [
  [34, 64, 1],
  [74, 40, 0.8],
  [112, 22, 1.1],
  [196, 30, 0.8],
  [272, 128, 0.9],
  [22, 150, 0.8],
  [56, 190, 1],
  [268, 190, 0.8],
  [150, 14, 0.7],
  [250, 32, 0.7],
  [40, 228, 0.7],
];

/** Each bird: where it starts (x, y), its size, how far it glides (px), and its pace (s). */
const BIRDS: Array<[number, number, number, number, number, number]> = [
  [250, 68, 1.1, -18, 17, 0],
  [268, 84, 0.85, -14, 21, -6],
  [242, 92, 0.7, -12, 14, -3],
  [34, 76, 0.75, 10, 19, -9],
];

/** The far mountains' peaks, left to right, as [x, y]; the ridge runs straight between them. */
const PEAKS: Array<[number, number]> = [
  [0, 262],
  [28, 238],
  [52, 250],
  [92, 214],
  [128, 246],
  [160, 230],
  [196, 252],
  [232, 220],
  [268, 244],
  [300, 232],
];

/** The ridges of the castle's hill and of the near hills (their skylines only). */
const MID_RIDGE = "M0 304 C30 290 70 284 110 292 C150 300 190 306 230 298 C260 292 284 296 300 302";
const NEAR_RIDGE =
  "M0 340 C40 326 80 322 130 332 C170 340 220 344 260 334 C278 330 292 330 300 333";

/**
 * Snow on a peak: down a third of each slope, with a ragged lower edge. `i` is the peak's
 * index in PEAKS (not the first or last point).
 */
function snowCap(i: number) {
  const [px, py] = PEAKS[i];
  const along = ([x, y]: [number, number], t: number) => [px + (x - px) * t, py + (y - py) * t];
  const [lx, ly] = along(PEAKS[i - 1], 0.32);
  const [rx, ry] = along(PEAKS[i + 1], 0.32);
  const mx = (lx + rx) / 2;
  const my = (ly + ry) / 2;
  return `M${lx} ${ly}L${px} ${py}L${rx} ${ry}L${(mx + rx) / 2} ${my - 2}L${mx + 2} ${my + 3}L${(lx + mx) / 2} ${my - 3}Z`;
}

/**
 * Winter (冬): snowflakes as [x, y, radius, fall (s), sway (px), sway pace (s), delay (s)],
 * mostly down the sides, where she does not stand in front of them.
 */
const SNOW: Array<[number, number, number, number, number, number, number]> = [
  [10, 40, 2.2, 13, 6, 4.2, -2],
  [28, 210, 1.7, 15, 5, 3.6, -9],
  [46, 120, 2.6, 11, 7, 4.8, -5],
  [16, 300, 1.8, 14, 4, 3.4, -12],
  [62, 260, 1.6, 16, 5, 4.4, -7],
  [120, 30, 2, 12, 6, 3.8, -3],
  [184, 60, 1.7, 15, 4, 4.6, -11],
  [238, 20, 2.4, 13, 7, 4, -6],
  [252, 280, 1.6, 16, 5, 3.2, -14],
  [262, 150, 2.1, 12, 6, 4.4, -1],
  [276, 230, 2.6, 14, 5, 3.8, -8],
  [288, 70, 1.8, 11, 4, 4.2, -4],
  [294, 330, 2.1, 15, 6, 3.6, -10],
  [36, 350, 1.7, 13, 5, 4, -13],
];

/** A bird in flight, seen from afar: two soft wings. */
const bird = (x: number, y: number, s: number) =>
  `M${x - 6 * s} ${y} Q${x - 3 * s} ${y - 3.5 * s} ${x} ${y} Q${x + 3 * s} ${y - 3.5 * s} ${x + 6 * s} ${y}`;

export function WindowView({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`window-view ${className ?? ""}`}
    >
      <defs>
        <linearGradient id="wv-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--wv-sky-0)" }} />
          <stop offset="0.38" style={{ stopColor: "var(--wv-sky-1)" }} />
          <stop offset="0.62" style={{ stopColor: "var(--wv-sky-2)" }} />
          <stop offset="0.8" style={{ stopColor: "var(--wv-sky-3)" }} />
        </linearGradient>
        <radialGradient id="wv-moon-glow">
          <stop offset="0" style={{ stopColor: "var(--wv-moon-glow)", stopOpacity: 0.7 }} />
          <stop offset="1" style={{ stopColor: "var(--wv-moon-glow)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="wv-mist" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--wv-mist)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--wv-mist)" }} />
        </linearGradient>
        {/* a soft warm glow around the bamboo */}
        <filter id="wv-bamboo-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.4"
            style={{
              floodColor: "var(--bamboo-glow)",
              floodOpacity: "var(--bamboo-glow-strength)",
            }}
          />
        </filter>
      </defs>

      <rect width={W} height={H} fill="url(#wv-sky)" />

      {/* stars, out only at night */}
      <g className="wv-stars" fill="#fffaf0">
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>

      {/* the window's own moon: large and low behind her, half hidden by her hair, so it reads
          as the backdrop rather than a second moon beside the real one */}
      <circle className="wv-moon-glow" cx="98" cy="86" r="104" fill="url(#wv-moon-glow)" />
      <circle cx="98" cy="86" r="46" fill="#fffaf0" />
      <g fill="#e6d6b6" opacity="0.35">
        <circle cx="84" cy="74" r="10" />
        <circle cx="112" cy="102" r="13" />
        <circle cx="70" cy="100" r="6" />
        <circle cx="104" cy="66" r="5" />
      </g>

      {/* birds gliding over the sky, each its own way */}
      <g fill="none" style={{ stroke: "var(--wv-bird)" }} strokeWidth="1.6" strokeLinecap="round">
        {BIRDS.map(([x, y, s, dx, dur, delay]) => (
          <path
            key={`${x}-${y}`}
            className="wv-bird"
            d={bird(x, y, s)}
            style={
              {
                "--dx": `${dx}px`,
                animationDuration: `${dur}s`,
                animationDelay: `${delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </g>

      {/* far mountains */}
      <path
        d={`M${PEAKS.map(([x, y]) => `${x} ${y}`).join(" L")} V${H} H0Z`}
        style={{ fill: "var(--wv-hill-far)" }}
      />
      {/* in winter, snow on the higher peaks */}
      <g className="wv-kisetsu wv-fuyu" style={{ fill: "var(--wv-snow)" }} opacity="0.92">
        {[1, 3, 5, 7].map((i) => (
          <path key={i} d={snowCap(i)} />
        ))}
      </g>
      {/* the castle's hill, with the white castle and a hall across the valley */}
      <path d={`${MID_RIDGE} V${H} H0Z`} style={{ fill: "var(--wv-hill-mid)" }} />
      <path
        className="wv-kisetsu wv-fuyu"
        d={MID_RIDGE}
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        style={{ stroke: "var(--wv-snow)" }}
        opacity="0.75"
      />
      <path d={castle.d} style={{ fill: "var(--wv-castle)" }} />
      <g className="wv-lamps">
        {castle.lamps.map((l) => (
          <rect key={`${l.x}-${l.y}`} x={l.x} y={l.y} width={l.w * 0.6} height={l.h} rx="0.8" />
        ))}
      </g>
      <path d={hall(258, 300, 22, 9)} style={{ fill: "var(--wv-castle)" }} opacity="0.85" />
      {/* near hills */}
      <path d={`${NEAR_RIDGE} V${H} H0Z`} style={{ fill: "var(--wv-hill-near)" }} />
      <path
        className="wv-kisetsu wv-fuyu"
        d={NEAR_RIDGE}
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{ stroke: "var(--wv-snow)" }}
        opacity="0.7"
      />
      {/* evening mist settling at the sill */}
      <rect y="300" width={W} height="135" fill="url(#wv-mist)" />
      {/* and two thin wisps of it, drifting along the foot of the hills */}
      <g style={{ fill: "var(--wv-mist)" }}>
        <ellipse className="wv-wisp" cx="70" cy="318" rx="70" ry="5" opacity="0.55" />
        <ellipse
          className="wv-wisp wv-wisp--slow"
          cx="230"
          cy="336"
          rx="80"
          ry="6"
          opacity="0.45"
        />
      </g>

      {/* winter: snow falling slowly, each flake swaying its own way (still, where it is, under
          reduced motion) */}
      <g className="wv-kisetsu wv-fuyu" style={{ fill: "var(--wv-snow)" }}>
        {SNOW.map(([x, y, r, fall, sway, swayPace, delay]) => (
          <g
            key={`${x}-${y}`}
            className="wv-sway"
            style={
              {
                "--sway": `${sway}px`,
                animationDuration: `${swayPace}s`,
                animationDelay: `${delay}s`,
              } as CSSProperties
            }
          >
            <circle
              className="wv-snow"
              cx={x}
              cy={y}
              r={r}
              style={
                {
                  "--y": `${y}px`,
                  animationDuration: `${fall}s`,
                  animationDelay: `${delay}s`,
                } as CSSProperties
              }
            />
          </g>
        ))}
      </g>

      {/* a lattice of thin bamboo (竹格子), lashed with cord where the poles cross */}
      <g className="wv-lattice" filter="url(#wv-bamboo-glow)">
        <Bamboo d="M0 168 H300 M0 312 H300" width={4.2} node={30} />
        <Bamboo d="M100 0 V435 M200 0 V435" width={4.2} node={34} />
        <g stroke="#5b3f22" strokeWidth="1.3" strokeLinecap="round">
          {LATTICE_CROSSINGS.map(([x, y]) => (
            <path
              key={`${x}-${y}`}
              d={`M${x - 4} ${y - 4} L${x + 4} ${y + 4} M${x + 4} ${y - 4} L${x - 4} ${y + 4}`}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

const LATTICE_CROSSINGS: Array<[number, number]> = [
  [100, 168],
  [200, 168],
  [100, 312],
  [200, 312],
];

/** Cream-brown bamboo: a dark edge, the cane, a thin shine, and its nodes (節) at intervals. */
const BAMBOO = { edge: "#8a6a3a", cane: "#d9bf8c", shine: "#f3e6c4", node: "#9c7a45" };

/** A bamboo pole (or several) along `d`, `width` thick, with a node every `node` units. */
function Bamboo({ d, width, node }: { d: string; width: number; node: number }) {
  return (
    <g fill="none" strokeLinecap="butt" strokeLinejoin="round">
      <path d={d} stroke={BAMBOO.edge} strokeWidth={width + 1.6} />
      <path d={d} stroke={BAMBOO.cane} strokeWidth={width} />
      <path d={d} stroke={BAMBOO.shine} strokeWidth={width * 0.28} opacity="0.9" />
      <path
        d={d}
        stroke={BAMBOO.node}
        strokeWidth={width + 2.2}
        strokeDasharray={`1.6 ${node - 1.6}`}
      />
    </g>
  );
}

/**
 * The window's frame: a cane of bamboo bent along the arch, drawn on the window's edge (half
 * inside, half out), behind Yuriku where she steps out over it. Same 300 × 435 shape as the
 * view; the bottom corners round like the window's.
 */
export function WindowFrame({ className }: { className?: string }) {
  const r = 20;
  const d = `M0 150 A150 150 0 0 1 ${W} 150 V${H - r} Q${W} ${H} ${W - r} ${H} H${r} Q0 ${H} 0 ${H - r} Z`;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      className={`window-frame overflow-visible ${className ?? ""}`}
    >
      <Bamboo d={d} width={7} node={38} />
    </svg>
  );
}

import { hall, keep } from "./Skyline";

/*
 * The view through Yuriku's window in the hero: sky, a moon of its own, a few birds, layered
 * hills with the white castle (花城) on one of them, and evening mist at the sill, behind a
 * light wooden lattice (格子). It is drawn at the window's own shape (3 : 4.35) and only fills
 * it; Yuriku stands in front.
 *
 * Its colours are CSS variables (`.window-view` in globals.css): dusk by day, deep blue with
 * stars and lit castle windows at night, following html[data-time] like the hero sky.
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
      </defs>

      <rect width={W} height={H} fill="url(#wv-sky)" />

      {/* stars, out only at night */}
      <g className="wv-stars" fill="#fffaf0">
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>

      {/* the window's own moon, high on the right, half hidden by her raised hand */}
      <circle cx="236" cy="84" r="62" fill="url(#wv-moon-glow)" />
      <circle cx="236" cy="84" r="23" fill="#fffaf0" />
      <g fill="#e6d6b6" opacity="0.35">
        <circle cx="229" cy="78" r="5" />
        <circle cx="243" cy="92" r="6.5" />
        <circle cx="240" cy="74" r="2.5" />
      </g>

      {/* birds crossing the sky on the left */}
      <g fill="none" style={{ stroke: "var(--wv-bird)" }} strokeWidth="1.3" strokeLinecap="round">
        <path d={bird(48, 132, 1)} />
        <path d={bird(70, 120, 0.8)} />
        <path d={bird(36, 112, 0.65)} />
        <path d={bird(262, 150, 0.6)} />
      </g>

      {/* far mountains */}
      <path
        d="M0 262 L28 238 L52 250 L92 214 L128 246 L160 230 L196 252 L232 220 L268 244 L300 232 V435 H0Z"
        style={{ fill: "var(--wv-hill-far)" }}
      />
      {/* the castle's hill, with the white castle and a hall across the valley */}
      <path
        d="M0 304 C30 290 70 284 110 292 C150 300 190 306 230 298 C260 292 284 296 300 302 V435 H0Z"
        style={{ fill: "var(--wv-hill-mid)" }}
      />
      <path d={castle.d} style={{ fill: "var(--wv-castle)" }} />
      <g className="wv-lamps">
        {castle.lamps.map((l) => (
          <rect key={`${l.x}-${l.y}`} x={l.x} y={l.y} width={l.w * 0.6} height={l.h} rx="0.8" />
        ))}
      </g>
      <path d={hall(258, 300, 22, 9)} style={{ fill: "var(--wv-castle)" }} opacity="0.85" />
      {/* near hills */}
      <path
        d="M0 340 C40 326 80 322 130 332 C170 340 220 344 260 334 C278 330 292 330 300 333 V435 H0Z"
        style={{ fill: "var(--wv-hill-near)" }}
      />
      {/* evening mist settling at the sill */}
      <rect y="300" width={W} height="135" fill="url(#wv-mist)" />

      {/* a light wooden lattice (格子) */}
      <g style={{ stroke: "var(--wv-lattice)" }} strokeWidth="2.4" opacity="0.32">
        <path d="M100 0 V435 M200 0 V435 M0 168 H300 M0 312 H300" />
      </g>
    </svg>
  );
}

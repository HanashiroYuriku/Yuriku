import type { CSSProperties, ReactElement } from "react";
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
 * Things drifting down through the view as [x, y, size, fall (s), sway (px), sway pace (s),
 * delay (s)], mostly down the sides, where she does not stand in front of them.
 */
type Drifter = [number, number, number, number, number, number, number];

/** Winter (冬): snowflakes (size is the radius). */
const SNOW: Drifter[] = [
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

/** Spring (春): cherry petals, slower and wider than snow, turning as they go. */
const PETALS: Drifter[] = [
  [12, 60, 1, 17, 11, 5.2, -3],
  [34, 190, 0.85, 19, 13, 4.6, -11],
  [52, 110, 1.1, 16, 10, 5.8, -7],
  [20, 290, 0.9, 18, 12, 4.8, -15],
  [128, 24, 0.9, 20, 11, 5.4, -5],
  [196, 40, 1, 17, 12, 5, -13],
  [244, 120, 1.1, 18, 10, 4.4, -2],
  [266, 250, 0.9, 16, 13, 5.6, -9],
  [284, 60, 1, 19, 11, 4.8, -16],
  [292, 320, 0.85, 17, 12, 5.2, -6],
  [60, 340, 1, 18, 10, 4.6, -12],
];

/** Autumn (秋): momiji leaves, tumbling; every other one more orange than red. */
const LEAVES: Drifter[] = [
  [16, 50, 1.1, 14, 9, 4.6, -4],
  [40, 230, 0.9, 16, 11, 5, -10],
  [58, 130, 1.2, 13, 8, 4.2, -1],
  [24, 320, 1, 15, 10, 5.4, -13],
  [150, 30, 0.9, 16, 9, 4.8, -7],
  [242, 70, 1.2, 14, 11, 4.4, -12],
  [258, 200, 1, 15, 9, 5.2, -5],
  [280, 130, 1.1, 13, 10, 4.6, -9],
  [290, 290, 0.9, 16, 8, 5, -2],
  [44, 380, 1, 14, 10, 4.4, -15],
];

/**
 * Summer (夏): fireflies (蛍) over the hills as [x, y, pace (s), delay (s), drift x, drift y]:
 * each glows up as it drifts a little way, then fades.
 */
const FIREFLIES: Array<[number, number, number, number, number, number]> = [
  [14, 352, 5.2, -1, 6, -8],
  [36, 300, 6.4, -3.5, -5, -6],
  [58, 380, 4.8, -2, 7, -5],
  [24, 410, 5.8, -4.6, -4, -9],
  [70, 324, 6, -0.6, 5, -7],
  [232, 318, 5.4, -2.8, -6, -6],
  [256, 372, 6.2, -1.4, 5, -8],
  [278, 296, 5, -3.9, -5, -7],
  [292, 400, 5.6, -0.2, -4, -6],
  [246, 420, 6.6, -5, 6, -5],
];

/**
 * Little trees on the near hills, as [x, ridge y, scale], down the sides: cherry in blossom
 * in spring, momiji in autumn.
 */
const GROVE: Array<[number, number, number]> = [
  [14, 338, 1.7],
  [64, 328, 1.35],
  [234, 340, 1.45],
  [284, 332, 1.75],
];

/**
 * A falling leaf centred on (x, y): pointed at both ends, with a short stem. (At this size a
 * many-pointed momiji reads as a star, so the leaves keep the simple shape.)
 */
function leaf(x: number, y: number, s: number) {
  const t = y - 3.4 * s;
  const b = y + 3.4 * s;
  return (
    `M${x} ${t}Q${x + 3 * s} ${y} ${x} ${b}Q${x - 3 * s} ${y} ${x} ${t}Z` +
    `M${x - 0.35 * s} ${b - 0.4 * s}h${0.7 * s}v${1.6 * s}h${-0.7 * s}Z`
  );
}

/**
 * Things drifting down through the view, each falling at its own pace (wv-fall) and swaying
 * its own way (wv-sway); `turn` makes each piece turn as it goes. Still, where each is drawn,
 * under reduced motion.
 */
function Drift({
  items,
  turn,
  piece,
}: {
  items: Drifter[];
  turn?: boolean;
  piece: (x: number, y: number, size: number, i: number) => ReactElement;
}) {
  return items.map(([x, y, size, fall, sway, swayPace, delay], i) => (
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
      <g
        className="wv-fall"
        style={
          {
            "--y": `${y}px`,
            animationDuration: `${fall}s`,
            animationDelay: `${delay}s`,
          } as CSSProperties
        }
      >
        {turn ? (
          <g className="wv-turn" style={{ animationDuration: `${swayPace * 1.4}s` }}>
            {piece(x, y, size, i)}
          </g>
        ) : (
          piece(x, y, size, i)
        )}
      </g>
    </g>
  ));
}

/**
 * Clusters along the near bough, as [x, y, radius]: blossom in spring, leaves in autumn.
 */
const BOUGH_CLUSTERS: Array<[number, number, number]> = [
  [4, 146, 7.5],
  [18, 178, 7],
  [10, 162, 5.5],
  [30, 128, 8],
  [50, 90, 7.5],
  [40, 106, 6],
  [62, 112, 7.5],
  [74, 152, 8],
  [66, 136, 6],
  [88, 98, 7],
  [110, 62, 7.5],
  [100, 78, 5.5],
  [114, 92, 6.5],
];

/**
 * A cherry blossom (桜) at (x, y), `r` from the heart to the petal tips: five petals, each
 * with the little notch at its tip, turned by `turn` radians.
 */
function blossom(x: number, y: number, r: number, turn: number) {
  const at = (a: number, d: number) =>
    `${(x + d * Math.cos(a)).toFixed(2)} ${(y + d * Math.sin(a)).toFixed(2)}`;
  return Array.from({ length: 5 }, (_, i) => {
    const a = turn + (i * 2 * Math.PI) / 5;
    return (
      `M${x} ${y}Q${at(a - 0.6, 0.78 * r)} ${at(a - 0.14, r)}L${at(a, 0.82 * r)}` +
      `L${at(a + 0.14, r)}Q${at(a + 0.6, 0.78 * r)} ${x} ${y}Z`
    );
  }).join("");
}

/**
 * A bough reaching in close from the window's left side, under and across the window's moon
 * (mostly against the sky, where it shows), so the little trees on the hills read as far away. It sways a little. In spring it is in
 * blossom, three flowers to a cluster; in autumn it carries round clusters of momiji.
 */
function Bough({ kind }: { kind: "sakura" | "momiji" }) {
  return (
    <g className="wv-bough">
      <g fill="none" strokeLinecap="round" style={{ stroke: "var(--wv-branch)" }}>
        <path d="M-8 152 Q30 132 62 112 Q88 96 114 92" strokeWidth="4.2" />
        <path d="M30 130 Q34 108 50 90" strokeWidth="2.4" />
        <path d="M62 112 Q60 134 74 152" strokeWidth="2.2" />
        <path d="M88 98 Q94 76 110 62" strokeWidth="2" />
        <path d="M10 146 Q6 162 18 178" strokeWidth="2" />
      </g>
      {kind === "sakura" ? <BoughBlossom /> : <BoughLeaves />}
    </g>
  );
}

function BoughBlossom() {
  const flowers = BOUGH_CLUSTERS.flatMap(([x, y, r]): Array<[number, number, number]> => [
    [x, y, r * 1.05],
    [x - r * 0.95, y + r * 0.65, r * 0.75],
    [x + r * 1.0, y + r * 0.45, r * 0.7],
  ]).map(([x, y, r], i): [number, number, number, number] => [x, y, r, i * 0.7]);
  return (
    <>
      <g style={{ fill: "var(--wv-blossom)" }}>
        {flowers.map(([x, y, r, turn]) => (
          <path key={`${x}-${y}`} d={blossom(x, y, r, turn)} />
        ))}
      </g>
      <g style={{ fill: "var(--wv-blossom-heart)" }}>
        {flowers.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r * 0.2} />
        ))}
      </g>
    </>
  );
}

/**
 * A momiji (紅葉) leaf at (x, y), `r` from its heart to the top tip: five pointed lobes
 * spread like a hand, the lowest two shorter, pointing `up` (radians); its stem would leave
 * from the heart the other way.
 */
function momiji(x: number, y: number, r: number, up: number) {
  const at = (a: number, d: number) =>
    `${(x + d * r * Math.cos(up + a)).toFixed(2)} ${(y + d * r * Math.sin(up + a)).toFixed(2)}`;
  const lobes: Array<[number, number]> = [
    [-1.8, 0.62],
    [-0.88, 0.92],
    [0, 1],
    [0.88, 0.92],
    [1.8, 0.62],
  ];
  let d = `M${at(Math.PI, 0.12)}L${at(-2.2, 0.3)}`;
  lobes.forEach(([a, len], i) => {
    const next = lobes[i + 1]?.[0] ?? 2.6;
    d += `L${at(a - 0.3, 0.55 * len)}L${at(a, len)}L${at(a + 0.3, 0.55 * len)}`;
    d += `L${at((a + next) / 2, 0.3)}`;
  });
  return `${d}Z`;
}

/** The three leaves of each cluster: which way each fans out from it, and its size. */
const LEAF_FAN: Array<[number, number]> = [
  [-1.05, 1.6],
  [0, 1.8],
  [1.05, 1.5],
];

function BoughLeaves() {
  // each cluster's point sits on the bough; its leaves fan out from there, each turned so its
  // stem runs straight back to that point
  const leaves = BOUGH_CLUSTERS.flatMap(([bx, by, r], c) =>
    LEAF_FAN.map(([spread, size]) => {
      const a = c * 2.4 + spread;
      const lr = r * size;
      const x = bx + Math.cos(a) * lr * 0.75;
      const y = by + Math.sin(a) * lr * 0.75;
      const baseX = (x - Math.cos(a) * lr * 0.12).toFixed(2);
      const baseY = (y - Math.sin(a) * lr * 0.12).toFixed(2);
      return { x, y, leaf: momiji(x, y, lr, a), stem: `M${bx} ${by}L${baseX} ${baseY}` };
    }),
  );
  return (
    <>
      <g fill="none" strokeWidth="0.9" strokeLinecap="round" style={{ stroke: "var(--wv-branch)" }}>
        {leaves.map(({ x, y, stem }) => (
          <path key={`${x}-${y}`} d={stem} />
        ))}
      </g>
      {leaves.map(({ x, y, leaf }, i) => (
        <path
          key={`${x}-${y}`}
          d={leaf}
          style={{ fill: i % 2 ? "var(--wv-near-leaf-2)" : "var(--wv-near-leaf)" }}
        />
      ))}
    </>
  );
}

/** A small round-crowned tree standing on the ridge at (x, y): a trunk and a few puffs. */
function Tree({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g>
      <rect
        x={x - 0.9 * s}
        y={y - 7 * s}
        width={1.8 * s}
        height={8 * s}
        style={{ fill: "var(--wv-trunk)" }}
      />
      <g style={{ fill: "var(--wv-crown)" }}>
        <circle cx={x} cy={y - 11 * s} r={6 * s} />
        <circle cx={x - 5 * s} cy={y - 7.5 * s} r={4.4 * s} />
        <circle cx={x + 5 * s} cy={y - 8 * s} r={4.6 * s} />
        <circle cx={x + 1 * s} cy={y - 15 * s} r={4 * s} />
      </g>
      <g style={{ fill: "var(--wv-crown-light)" }}>
        <circle cx={x - 2.5 * s} cy={y - 13 * s} r={1.6 * s} />
        <circle cx={x + 3 * s} cy={y - 10 * s} r={1.3 * s} />
        <circle cx={x - 5 * s} cy={y - 8.5 * s} r={1.1 * s} />
      </g>
    </g>
  );
}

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
        {/* at night each window flickers softly like a lantern, each on its own pace */}
        {castle.lamps.map((l, i) => (
          <rect
            key={`${l.x}-${l.y}`}
            x={l.x}
            y={l.y}
            width={l.w * 0.6}
            height={l.h}
            rx="0.8"
            style={{
              animationDuration: `${2.6 + ((i * 0.7) % 1.9)}s`,
              animationDelay: `${-i * 0.9}s`,
            }}
          />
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
      {/* cherry trees in blossom in spring, momiji in autumn, down both sides */}
      <g className="wv-kisetsu wv-haru wv-sakura">
        {GROVE.map(([x, y, s]) => (
          <Tree key={x} x={x} y={y} s={s} />
        ))}
      </g>
      <g className="wv-kisetsu wv-aki wv-momiji">
        {GROVE.map(([x, y, s]) => (
          <Tree key={x} x={x} y={y} s={s} />
        ))}
      </g>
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

      {/* and close by, a bough of the same across the top-left corner of the window */}
      <g className="wv-kisetsu wv-haru wv-sakura">
        <Bough kind="sakura" />
      </g>
      <g className="wv-kisetsu wv-aki wv-momiji">
        <Bough kind="momiji" />
      </g>

      {/* the season in the air: snow in winter, cherry petals in spring, momiji in autumn,
          and fireflies over the hills in summer */}
      <g className="wv-kisetsu wv-fuyu" style={{ fill: "var(--wv-snow)" }}>
        <Drift items={SNOW} piece={(x, y, r) => <circle cx={x} cy={y} r={r} />} />
      </g>
      <g className="wv-kisetsu wv-haru" style={{ fill: "var(--wv-petal)" }}>
        <Drift
          items={PETALS}
          turn
          piece={(x, y, s) => <ellipse cx={x} cy={y} rx={2.8 * s} ry={1.6 * s} />}
        />
      </g>
      <g className="wv-kisetsu wv-aki">
        <Drift
          items={LEAVES}
          turn
          piece={(x, y, s, i) => (
            <path
              d={leaf(x, y, s)}
              style={{ fill: i % 2 ? "var(--wv-leaf-2)" : "var(--wv-leaf)" }}
            />
          )}
        />
      </g>
      <g className="wv-kisetsu wv-natsu" style={{ fill: "var(--wv-firefly)" }}>
        {FIREFLIES.map(([x, y, pace, delay, dx, dy]) => (
          <g
            key={`${x}-${y}`}
            className="wv-firefly"
            style={
              {
                "--dx": `${dx}px`,
                "--dy": `${dy}px`,
                animationDuration: `${pace}s`,
                animationDelay: `${delay}s`,
              } as CSSProperties
            }
          >
            <circle cx={x} cy={y} r="4.5" opacity="0.3" />
            <circle cx={x} cy={y} r="1.5" />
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

/**
 * The window's sill: the bottom of the same bamboo frame, drawn again in front of Yuriku, so
 * her legs pass behind it rather than ending in a hard cut on top of it.
 */
export function WindowSill({ className }: { className?: string }) {
  const r = 20;
  const d = `M0 ${H - r - 6} V${H - r} Q0 ${H} ${r} ${H} H${W - r} Q${W} ${H} ${W} ${H - r} V${H - r - 6}`;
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

import type { SVGProps } from "react";
import type { NameMotif } from "@/types/content";
import { JASMINE_PETAL_PATH } from "./Jasmine";

/*
 * Faint one-colour scenes behind the name cards (名の由来), one per part of the name.
 * Each is drawn in a 320 × 220 box and anchored to the card's bottom-right corner;
 * colour and strength come from the caller through `currentColor`.
 */

const LEAF = "M0 0 C 7 -8, 20 -9, 30 0 C 20 9, 7 8, 0 0 Z";
const BUD = "M0 0 C 4 -5, 4 -14, 0 -19 C -4 -14, -4 -5, 0 0 Z";
const SPARKLE = "M0 -10 Q 1.2 -1.2 10 0 Q 1.2 1.2 0 10 Q -1.2 1.2 -10 0 Q -1.2 -1.2 0 -10 Z";

/** Five jasmine petals around (x, y); `s` scales the 47-unit petal. */
function Blossom({ x, y, s, r = 0 }: { x: number; y: number; s: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={JASMINE_PETAL_PATH} transform={`rotate(${a})`} />
      ))}
    </g>
  );
}

/** An upturned roof, eave line at y. */
function roof(cx: number, y: number, w: number, h: number) {
  const L = cx - w / 2;
  const R = cx + w / 2;
  const top = y - h;
  const tl = cx - w * 0.2;
  const tr = cx + w * 0.2;
  return (
    `M${L - 4},${y - 5}Q${L + w * 0.14},${y + 1} ${cx},${y + 1}Q${R - w * 0.14},${y + 1} ${R + 4},${y - 5}` +
    `Q${R - w * 0.2},${y - h * 0.3} ${tr},${top}L${tl},${top}Q${L + w * 0.2},${y - h * 0.3} ${L - 4},${y - 5}Z`
  );
}

/** A castle keep: stone base and tiers of bodies under roofs, widest at the bottom. */
function keep(cx: number, baseY: number, tiers: Array<[number, number]>) {
  const parts: string[] = [];
  const baseW = tiers[0][0] + 16;
  parts.push(
    `M${cx - baseW / 2},${baseY}L${cx - baseW / 2 + 6},${baseY - 26}H${cx + baseW / 2 - 6}L${cx + baseW / 2},${baseY}Z`,
  );
  let y = baseY - 26;
  for (const [w, h] of tiers) {
    parts.push(`M${cx - w / 2},${y}V${y - h}H${cx + w / 2}V${y}Z`);
    parts.push(roof(cx, y - h + 3, w + 26, 14));
    y = y - h - 9;
  }
  // ridge ornaments (shachihoko) on the top roof
  const top = y + 9 - 14 + 3;
  parts.push(`M${cx - 9},${top}l2,-7l3,7Z M${cx + 4},${top}l3,-7l2,7Z`);
  return parts.join("");
}

/** 花城: a castle on its hill, jasmine blooming in front of it. */
function CastleScene() {
  return (
    <>
      <path d="M0 220V200Q70 184 150 190T320 172V220Z" />
      <path
        d={keep(232, 182, [
          [62, 20],
          [46, 16],
          [30, 14],
        ])}
      />
      <path d={keep(140, 192, [[30, 14]])} opacity={0.7} />
      <path
        d="M10 214C40 196 70 194 108 200"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      {[
        [36, 197, -20],
        [74, 196, 24],
      ].map(([x, y, r]) => (
        <path key={x} d={LEAF} transform={`translate(${x} ${y}) rotate(${r}) scale(0.9)`} />
      ))}
      <Blossom x={28} y={188} s={0.36} r={8} />
      <Blossom x={62} y={182} s={0.28} r={-14} />
      <Blossom x={98} y={192} s={0.24} r={20} />
      <Blossom x={180} y={40} s={0.14} r={30} />
      <path d={JASMINE_PETAL_PATH} transform="translate(120 70) rotate(60) scale(0.3)" />
      <path d={JASMINE_PETAL_PATH} transform="translate(290 46) rotate(-40) scale(0.26)" />
    </>
  );
}

/** One crane in flight, facing left, centred on its body. */
function Crane({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* far wing */}
      <path d="M6 -4C20 -30 48 -42 78 -40C62 -32 50 -22 42 -6Z" opacity={0.6} />
      {/* body and tail */}
      <ellipse cx={0} cy={0} rx={26} ry={9} transform="rotate(-8)" />
      <path d="M20 -4L38 -10L34 6Z" />
      {/* neck, head and beak */}
      <path
        d="M-20 -4C-36 -10 -48 -16 -62 -18"
        fill="none"
        stroke="currentColor"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      <circle cx={-64} cy={-19} r={5} />
      <path d="M-67 -21L-86 -16L-67 -16Z" />
      {/* legs trailing behind */}
      <path
        d="M20 3L64 10M20 6L62 15"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      {/* near wing, raised, with feathered tips */}
      <path d="M-10 -6C-6 -40 18 -64 50 -74L44 -64L56 -66L46 -54L58 -54L44 -42C34 -36 28 -26 26 -8Z" />
    </g>
  );
}

/** 優: two cranes gliding over bands of evening mist (霞). */
function GraceScene() {
  return (
    <>
      <Crane x={214} y={84} s={1.05} />
      <Crane x={96} y={118} s={0.55} />
      {[
        [150, 150, 180, 15],
        [96, 170, 150, 15],
        [196, 190, 140, 15],
        [12, 198, 120, 13],
      ].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} />
      ))}
    </>
  );
}

/** 莉: a sprig of jasmine reaching in from the corner. */
function JasmineScene() {
  return (
    <>
      <path
        d="M334 214C280 196 236 158 176 146C134 138 104 116 82 92M236 162C226 136 240 112 262 98"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {[
        [300, 202, 150, 1.3],
        [270, 186, -150, 1.2],
        [210, 152, 190, 1.4],
        [140, 132, -140, 1.2],
        [110, 116, 150, 1.1],
        [244, 136, -100, 1.1],
      ].map(([x, y, r, s]) => (
        <path
          key={`${x}-${y}`}
          d={LEAF}
          transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
        />
      ))}
      <Blossom x={176} y={146} s={0.62} r={6} />
      <Blossom x={82} y={90} s={0.48} r={-18} />
      <Blossom x={264} y={96} s={0.5} r={24} />
      <Blossom x={312} y={168} s={0.4} r={-6} />
      {[
        [126, 104, -30],
        [228, 120, 10],
        [290, 76, 30],
      ].map(([x, y, r]) => (
        <path
          key={`${x}-${y}`}
          d={BUD}
          transform={`translate(${x} ${y}) rotate(${r}) scale(1.2)`}
        />
      ))}
    </>
  );
}

/** A hexagonal cut stone like the site's jewel, facets drawn in paper-white lines. */
function HexGem({ x, y, r }: { x: number; y: number; r: number }) {
  const outer = [0, 60, 120, 180, 240, 300].map((a) => {
    const t = ((a - 90) * Math.PI) / 180;
    return [x + r * Math.cos(t), y + r * Math.sin(t)];
  });
  const inner = outer.map(([px, py]) => [x + (px - x) * 0.48, y + (py - y) * 0.48]);
  const pts = (p: number[][]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
  return (
    <g>
      <polygon points={pts(outer)} />
      <g fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={1.4} strokeLinejoin="round">
        <polygon points={pts(inner)} />
        {outer.map(([a, b], i) => (
          <line key={i} x1={a} y1={b} x2={inner[i][0]} y2={inner[i][1]} />
        ))}
      </g>
    </g>
  );
}

/** A brilliant cut seen from the side: crown over a pointed pavilion. */
function Brilliant({ x, y, w }: { x: number; y: number; w: number }) {
  const h = w * 0.62;
  const crown = w * 0.2;
  const L = x - w / 2;
  const R = x + w / 2;
  return (
    <g>
      <path
        d={`M${L + w * 0.18},${y}H${R - w * 0.18}L${R},${y + crown}L${x},${y + h}L${L},${y + crown}Z`}
      />
      <path
        d={`M${L},${y + crown}H${R}M${L + w * 0.18},${y}L${x - w * 0.12},${y + crown}L${x},${y + h}L${x + w * 0.12},${y + crown}L${R - w * 0.18},${y}`}
        fill="none"
        stroke="#fff"
        strokeOpacity={0.75}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </g>
  );
}

/** 玖: a little heap of cut stones, with a few glints. */
function JewelScene() {
  return (
    <>
      <HexGem x={246} y={150} r={58} />
      <Brilliant x={130} y={160} w={74} />
      <HexGem x={300} y={58} r={18} />
      <Brilliant x={62} y={118} w={34} />
      {[
        [190, 62, 1.2],
        [92, 70, 0.8],
        [176, 204, 0.9],
        [312, 112, 0.7],
      ].map(([x, y, s]) => (
        <path key={`${x}-${y}`} d={SPARKLE} transform={`translate(${x} ${y}) scale(${s})`} />
      ))}
    </>
  );
}

const scenes: Record<NameMotif, () => React.JSX.Element> = {
  castle: CastleScene,
  grace: GraceScene,
  jasmine: JasmineScene,
  jewel: JewelScene,
};

type NameSceneProps = Omit<SVGProps<SVGSVGElement>, "children"> & { motif: NameMotif };

/** The faint scene for one part of the name. Decorative. */
export function NameScene({ motif, ...rest }: NameSceneProps) {
  const Scene = scenes[motif];
  return (
    <svg
      viewBox="0 0 320 220"
      preserveAspectRatio="xMaxYMax meet"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <Scene />
    </svg>
  );
}

/**
 * A torii gate between two jasmine blossoms, on a gentle rise: the small device in the middle
 * of each section's gold rule. One colour (`currentColor`). Decorative.
 */
export function ToriiBloom(props: Omit<SVGProps<SVGSVGElement>, "children">) {
  return (
    <svg viewBox="0 74 200 112" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M8 184Q100 168 192 184V186H8Z" />
      {/* kasagi (the upswept top beam) and the shimaki under it */}
      <path d="M42 86Q100 98 158 86L155 96Q100 106 45 96Z" />
      <rect x={54} y={101} width={92} height={6} />
      {/* the two pillars, slightly splayed */}
      <path d="M67 107H77L79 182H65Z M123 107H133L135 182H121Z" />
      {/* nuki (the tie beam) and the gakuzuka strut between the beams */}
      <rect x={56} y={124} width={88} height={7} />
      <rect x={96} y={107} width={8} height={17} />
      <Blossom x={38} y={162} s={0.36} r={8} />
      <Blossom x={162} y={162} s={0.36} r={-8} />
      <Blossom x={14} y={175} s={0.2} r={-20} />
      <Blossom x={186} y={175} s={0.2} r={20} />
    </svg>
  );
}

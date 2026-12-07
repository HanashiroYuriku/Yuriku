import type { SVGProps } from "react";

type SkylineProps = SVGProps<SVGSVGElement> & {
  /** Colour of the near layer (the castle). It should match the section below for a seamless edge. */
  nearColor?: string;
  /** Colour of the distant roofs and hills. */
  farColor?: string;
  /** Colour of the lit windows. */
  lampColor?: string;
};

const W = 1440;
const H = 280;

/** A curved, upturned Japanese roof centred on cx, eave line at y. Returns [path, ridgeY]. */
function roof(cx: number, y: number, w: number, h: number): [string, number] {
  const L = cx - w / 2;
  const R = cx + w / 2;
  const top = y - h;
  const tl = cx - w * 0.2;
  const tr = cx + w * 0.2;
  const d = [
    `M${L - 7},${y - 8}`,
    `Q${L + w * 0.14},${y + 2} ${cx},${y + 2}`,
    `Q${R - w * 0.14},${y + 2} ${R + 7},${y - 8}`,
    `Q${R - w * 0.2},${y - h * 0.3} ${tr},${top}`,
    `L${tl},${top}`,
    `Q${L + w * 0.2},${y - h * 0.3} ${L - 7},${y - 8}Z`,
    // little ridge ornaments at both ends
    `M${tl - 3},${top + 1}L${tl + 1},${top - 7}L${tl + 5},${top + 1}Z`,
    `M${tr - 5},${top + 1}L${tr - 1},${top - 7}L${tr + 3},${top + 1}Z`,
  ].join("");
  return [d, top];
}

type Tier = { body: number; bodyH: number; roofW: number; roofH: number };

/** A castle keep (天守): stone base, then stacked tiers, each with a body and a roof. */
export function keep(cx: number, baseY: number, baseW: number, baseH: number, tiers: Tier[]) {
  const shapes: string[] = [];
  const lamps: Array<{ x: number; y: number; w: number; h: number }> = [];
  const topW = baseW * 0.8;
  const baseTop = baseY - baseH;
  shapes.push(
    `M${cx - baseW / 2},${baseY}Q${cx - topW / 2 - 4},${baseY - baseH * 0.4} ${cx - topW / 2},${baseTop}` +
      `L${cx + topW / 2},${baseTop}Q${cx + topW / 2 + 4},${baseY - baseH * 0.4} ${cx + baseW / 2},${baseY}Z`,
  );
  let y = baseTop + 2;
  for (const t of tiers) {
    const bodyTop = y - t.bodyH;
    shapes.push(`M${cx - t.body / 2},${y}V${bodyTop}H${cx + t.body / 2}V${y}Z`);
    const n = Math.max(2, Math.round(t.body / 34));
    const gap = t.body / (n + 1);
    for (let i = 1; i <= n; i++) {
      lamps.push({
        x: cx - t.body / 2 + gap * i - 3,
        y: bodyTop + t.bodyH * 0.45,
        w: 6,
        h: t.bodyH * 0.32,
      });
    }
    const [d, top] = roof(cx, bodyTop + 3, t.roofW, t.roofH);
    shapes.push(d);
    y = top + 3;
  }
  return { d: shapes.join(""), lamps };
}

/** A low hall with one roof. */
export function hall(cx: number, baseY: number, w: number, h: number) {
  const bodyTop = baseY - h;
  const [r] = roof(cx, bodyTop + 3, w * 1.3, h * 0.9);
  return `M${cx - w / 2},${baseY}V${bodyTop}H${cx + w / 2}V${baseY}Z${r}`;
}

/** A pine clump, a few overlapping rounded shapes. */
function pine(cx: number, baseY: number, s: number) {
  return [
    `M${cx - 2 * s},${baseY}V${baseY - 18 * s}H${cx + 2 * s}V${baseY}Z`,
    `M${cx - 26 * s},${baseY - 16 * s}Q${cx},${baseY - 34 * s} ${cx + 26 * s},${baseY - 16 * s}Q${cx},${baseY - 22 * s} ${cx - 26 * s},${baseY - 16 * s}Z`,
    `M${cx - 18 * s},${baseY - 26 * s}Q${cx},${baseY - 44 * s} ${cx + 20 * s},${baseY - 26 * s}Q${cx},${baseY - 31 * s} ${cx - 18 * s},${baseY - 26 * s}Z`,
  ].join("");
}

const mainKeep = keep(560, 236, 250, 46, [
  { body: 150, bodyH: 30, roofW: 214, roofH: 24 },
  { body: 116, bodyH: 26, roofW: 170, roofH: 21 },
  { body: 86, bodyH: 22, roofW: 128, roofH: 19 },
  { body: 58, bodyH: 20, roofW: 92, roofH: 22 },
]);
const turret = keep(1150, 248, 120, 28, [
  { body: 76, bodyH: 22, roofW: 112, roofH: 18 },
  { body: 52, bodyH: 18, roofW: 80, roofH: 18 },
]);

const nearPath = [
  mainKeep.d,
  turret.d,
  // the outer wall with its little tiled cap, running the whole width
  `M0,${H}V252H${W}V${H}Z`,
  `M-10,253Q${W / 2},247 ${W + 10},253L${W + 10},247Q${W / 2},241 -10,247Z`,
  hall(250, 254, 120, 26),
  hall(880, 254, 150, 24),
  hall(1340, 254, 90, 22),
  pine(80, 252, 1.4),
  pine(760, 252, 1.1),
  pine(1010, 252, 1.5),
  pine(1260, 252, 1),
].join("");

const farPath = [
  `M0,${H}V214Q160,186 340,206Q520,226 700,196Q900,166 1080,200Q1260,230 ${W},192V${H}Z`,
  hall(160, 210, 80, 20),
  hall(420, 216, 64, 18),
  hall(980, 206, 90, 20),
  hall(1290, 214, 70, 18),
  pine(330, 210, 0.9),
  pine(1060, 204, 1.1),
].join("");

/**
 * The distant Flower Castle: a far layer of hills and halls, and a near layer with the keep,
 * a corner turret and the outer wall. Lit windows glow softly at dusk.
 */
export function Skyline({
  nearColor = "var(--color-jasmine)",
  farColor = "var(--color-horizon-pink)",
  lampColor = "var(--color-gold)",
  ...rest
}: SkylineProps) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {/* classes let the night sky recolour the hills and light the windows (globals.css) */}
      <path className="skyline-far" d={farPath} fill={farColor} opacity={0.75} />
      <path d={nearPath} fill={nearColor} />
      <g className="castle-lamps" fill={lampColor}>
        {[...mainKeep.lamps, ...turret.lamps].map((l, i) => (
          // at night each window flickers like a lantern, each on its own pace (globals.css)
          <rect
            key={i}
            x={l.x}
            y={l.y}
            width={l.w}
            height={l.h}
            opacity={0.9}
            rx={1.5}
            style={{
              animationDuration: `${2.8 + ((i * 0.7) % 2.1)}s`,
              animationDelay: `${-i * 1.1}s`,
            }}
          />
        ))}
      </g>
    </svg>
  );
}

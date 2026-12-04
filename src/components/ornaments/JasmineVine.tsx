import type { SVGProps } from "react";
import { Jasmine } from "./Jasmine";

type JasmineVineProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Rendered width; height follows the 320 × 140 drawing. */
  width?: number | string;
  /** Mirror horizontally, so the vine can climb from the other side. */
  flip?: boolean;
  /** Petal colour of the flowers and buds. */
  flowerColor?: string;
  /** Thin outline around petals: needed on white paper, not on dark skies. */
  outline?: string;
  /** Leaf colours (front and back). */
  leafColor?: string;
  leafShade?: string;
  stemColor?: string;
};

/** A leaf pointing along +x from the origin. */
const LEAF = "M0 0 C 7 -8, 20 -9, 30 0 C 20 9, 7 8, 0 0 Z";
/** A closed jasmine bud pointing up from the origin; its tip blushes pink, as real buds do. */
const BUD = "M0 0 C 4 -5, 4 -14, 0 -19 C -4 -14, -4 -5, 0 0 Z";

// [x, y, rotation°, scale] along the stems
const LEAVES: Array<[number, number, number, number]> = [
  [26, 113, -28, 0.9],
  [58, 116, 38, 0.85],
  [92, 117, -22, 1.05],
  [128, 98, -70, 0.9],
  [150, 80, 25, 0.8],
  [186, 80, 28, 0.95],
  [214, 73, -42, 1],
  [262, 63, 22, 0.85],
  [292, 46, -58, 0.8],
];
// [x, y, size, rotation°]
const FLOWERS: Array<[number, number, number, number]> = [
  [160, 56, 40, 8],
  [232, 58, 30, -14],
  [304, 24, 30, 20],
  [72, 104, 22, 30],
];
// [x, y, rotation°, scale]
const BUDS: Array<[number, number, number, number]> = [
  [196, 66, 18, 1],
  [276, 48, -10, 0.9],
  [112, 100, -24, 0.85],
  [182, 54, 40, 0.75],
];

/**
 * A trailing sprig of white jasmine: one curving stem, a side branch, jade leaves, open flowers
 * and pink-tipped buds. Decorative only; place it along section edges and frames.
 */
export function JasmineVine({
  width = 320,
  flip = false,
  flowerColor = "#ffffff",
  outline,
  leafColor = "var(--color-jade)",
  leafShade = "var(--color-jade-deep)",
  stemColor = "var(--color-jade-deep)",
  ...rest
}: JasmineVineProps) {
  return (
    <svg
      viewBox="0 0 320 140"
      width={width}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      {...rest}
    >
      <g transform={flip ? "translate(320 0) scale(-1 1)" : undefined}>
        {/* stems */}
        <g fill="none" stroke={stemColor} strokeLinecap="round">
          <path
            d="M2 122 C 48 102, 70 132, 120 110 S 198 62, 248 70 S 296 52, 306 28"
            strokeWidth={2.4}
          />
          <path d="M120 110 C 126 88, 140 70, 158 60" strokeWidth={1.8} />
          <path d="M248 70 C 240 64, 236 62, 232 60" strokeWidth={1.4} />
          <path d="M196 74 C 196 70, 196 68, 196 66" strokeWidth={1.2} />
          <path d="M272 58 C 274 54, 275 51, 276 48" strokeWidth={1.2} />
          <path d="M106 112 C 108 107, 110 103, 112 100" strokeWidth={1.2} />
          <path d="M164 72 C 172 64, 178 58, 182 54" strokeWidth={1.1} />
          <path d="M62 112 C 66 109, 69 106, 72 104" strokeWidth={1.2} />
        </g>

        {/* leaves, with a lighter midrib */}
        {LEAVES.map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <path d={LEAF} fill={i % 2 ? leafShade : leafColor} />
            <path
              d="M2 0 C 10 -1, 20 -1, 28 0"
              fill="none"
              stroke="var(--color-jade-light)"
              strokeWidth={0.9}
              opacity={0.8}
            />
          </g>
        ))}

        {/* buds */}
        {BUDS.map(([x, y, r, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <path
              d={BUD}
              fill={flowerColor}
              stroke={outline ?? "none"}
              strokeWidth={outline ? 1.2 : 0}
            />
            <path
              d="M0 -12 C 3 -14, 2 -17, 0 -19 C -2 -17, -3 -14, 0 -12 Z"
              fill="var(--color-horizon-pink)"
            />
          </g>
        ))}

        {/* open flowers */}
        {FLOWERS.map(([x, y, size, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <Jasmine
              x={x - size / 2}
              y={y - size / 2}
              size={size}
              color={flowerColor}
              outline={outline}
              detailed={size > 28}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

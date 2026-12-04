import type { SVGProps } from "react";
import { JASMINE_PETAL_PATH } from "./Jasmine";

type JasmineKamonProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  /** The single colour of the crest, as a family crest (kamon) traditionally is. */
  color?: string;
};

const hexagon = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

/**
 * The Hanashiro crest: a white jasmine inside a double hexagon (亀甲 tortoise-shell frame).
 * One colour only; the flower is drawn as a cut-out outline so it reads at small sizes.
 */
export function JasmineKamon({ size = 48, color = "currentColor", ...rest }: JasmineKamonProps) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <polygon
        points={hexagon(46)}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <polygon
        points={hexagon(38.5)}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <g transform="scale(0.78)" fill={color}>
        {[0, 72, 144, 216, 288].map((angle) => (
          <path key={angle} d={JASMINE_PETAL_PATH} transform={`rotate(${angle + 36})`} />
        ))}
      </g>
      <circle r={6} fill="none" stroke={color} strokeWidth={2} />
      <circle r={2} fill={color} />
    </svg>
  );
}

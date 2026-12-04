import { useId, type SVGProps } from "react";
import { JASMINE_PETAL_PATH } from "./Jasmine";

type JasmineKamonProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  /** The single colour of the crest, as a family crest (kamon) traditionally is. */
  color?: string;
  /**
   * Finer crest for large sizes: veined petals cut out of the flower, small sepals between
   * the petals, and a diamond (菱 hishi) at each corner. Keep it off below ~60 px.
   */
  detailed?: boolean;
};

const ANGLES = [0, 72, 144, 216, 288];

const hexPoints = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [r * Math.cos(a), r * Math.sin(a)] as const;
  });
const hexagon = (r: number) =>
  hexPoints(r)
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(" ");

/**
 * The Hanashiro crest: a white jasmine inside a double hexagon (亀甲 tortoise-shell frame).
 * One colour only; the details are cut-outs, as on a real family crest.
 */
export function JasmineKamon({
  size = 48,
  color = "currentColor",
  detailed = false,
  ...rest
}: JasmineKamonProps) {
  const maskId = `kamon-veins-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {detailed && (
        <defs>
          {/* veins knocked out of the petals */}
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
            <rect x="-50" y="-50" width="100" height="100" fill="#fff" />
            <g
              transform="scale(0.78)"
              fill="none"
              stroke="#000"
              strokeWidth={1.7}
              strokeLinecap="round"
            >
              {ANGLES.map((a) => (
                <g key={a} transform={`rotate(${a + 36})`}>
                  <path d="M0.5 -10 C 2.5 -19, 3.5 -27, 2.5 -35" />
                  <path d="M1.5 -20 C 4 -23, 6 -26, 7 -29" strokeWidth={1.1} />
                  <path d="M1 -17 C -2 -21, -4 -24, -5 -28" strokeWidth={1.1} />
                </g>
              ))}
            </g>
          </mask>
        </defs>
      )}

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

      {detailed && (
        <>
          {/* 菱 diamonds tucked into each corner */}
          {hexPoints(33).map(([x, y], i) => (
            <path
              key={i}
              d="M0 -3.6 L 2.2 0 L 0 3.6 L -2.2 0 Z"
              fill={color}
              transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${i * 60})`}
            />
          ))}
          {/* slender sepals between the petals */}
          <g fill={color}>
            {ANGLES.map((a) => (
              <path key={a} d="M0 -9 L 2.4 -21 L 0 -29 L -2.4 -21 Z" transform={`rotate(${a})`} />
            ))}
          </g>
        </>
      )}

      {/* the mask sits on an untransformed group so its coordinates match the root */}
      <g mask={detailed ? `url(#${maskId})` : undefined}>
        <g transform="scale(0.78)" fill={color}>
          {ANGLES.map((angle) => (
            <path key={angle} d={JASMINE_PETAL_PATH} transform={`rotate(${angle + 36})`} />
          ))}
        </g>
      </g>
      <circle r={6} fill="none" stroke={color} strokeWidth={2} />
      <circle r={2} fill={color} />
      {detailed &&
        ANGLES.map((a) => (
          <circle key={a} cx={0} cy={-8.8} r={0.9} fill={color} transform={`rotate(${a + 36})`} />
        ))}
    </svg>
  );
}

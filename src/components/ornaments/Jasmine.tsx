import type { SVGProps } from "react";

/**
 * A single white-jasmine petal pointing up, centred on (0, 0).
 * Slightly asymmetric so five of them read as a gentle pinwheel.
 */
export const JASMINE_PETAL_PATH =
  "M0 -5 C 8 -12, 13 -28, 4 -42 C 0 -47, -6 -43, -8 -34 C -11 -22, -7 -11, 0 -5 Z";

type JasmineProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Rendered width and height in px (or any CSS length). */
  size?: number | string;
  /** Petal colour. Defaults to the current text colour. */
  color?: string;
  /** Colour of the small centre. */
  centerColor?: string;
  /** Draw a thin vein on each petal (nicer at large sizes). */
  detailed?: boolean;
  /** Optional petal outline, so a white flower still reads on white paper. */
  outline?: string;
};

/** Five-petalled white jasmine, drawn from one rotated petal. */
export function Jasmine({
  size = 48,
  color = "currentColor",
  centerColor = "var(--color-gold)",
  detailed = false,
  outline,
  ...rest
}: JasmineProps) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <g
        fill={color}
        stroke={outline ?? "none"}
        strokeWidth={outline ? 1.8 : 0}
        strokeLinejoin="round"
      >
        {[0, 72, 144, 216, 288].map((angle) => (
          <path key={angle} d={JASMINE_PETAL_PATH} transform={`rotate(${angle})`} />
        ))}
      </g>
      {detailed && (
        <g fill="none" stroke={centerColor} strokeOpacity={0.35} strokeWidth={1}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <path key={angle} d="M0 -8 C 2 -18, 3 -28, 2 -36" transform={`rotate(${angle})`} />
          ))}
        </g>
      )}
      <circle r={5.5} fill={centerColor} />
      <circle r={2.2} fill={color} opacity={0.7} />
    </svg>
  );
}

import { useId, type SVGProps } from "react";

type JewelProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  /**
   * Add the slow light sweep across the facets. Off by default: an animated SVG repaints on
   * the main thread, so keep it to one or two prominent jewels.
   */
  shimmer?: boolean;
};

/**
 * A small faceted amethyst jewel (玖) seen from above: a hexagonal table surrounded by six
 * triangular facets in three tones of violet, with an optional moving glint.
 */
export function Jewel({ size = 20, shimmer = false, ...rest }: JewelProps) {
  const id = useId().replace(/:/g, "");
  const clipId = `jewel-clip-${id}`;
  const glintId = `jewel-glint-${id}`;

  const outer = [
    [0, -46],
    [40, -23],
    [40, 23],
    [0, 46],
    [-40, 23],
    [-40, -23],
  ];
  const inner = outer.map(([x, y]) => [x * 0.48, y * 0.48]);
  const tones = [
    "var(--color-amethyst-light)",
    "var(--color-amethyst)",
    "var(--color-amethyst-deep)",
    "var(--color-amethyst-deep)",
    "var(--color-amethyst)",
    "var(--color-amethyst-light)",
  ];
  const pts = (p: number[][]) => p.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <defs>
        <clipPath id={clipId}>
          <polygon points={pts(outer)} />
        </clipPath>
        <linearGradient id={glintId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {outer.map((p, i) => {
        const q = outer[(i + 1) % 6];
        return (
          <polygon key={i} points={pts([p, q, inner[(i + 1) % 6], inner[i]])} fill={tones[i]} />
        );
      })}
      <polygon points={pts(inner)} fill="var(--color-amethyst-light)" />
      <polygon points={pts(inner.slice(0, 3).concat([[0, 0]]))} fill="#fff" opacity={0.28} />
      <polygon
        points={pts(outer)}
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {shimmer && (
        <g clipPath={`url(#${clipId})`}>
          <rect
            className="jewel-glint"
            x={-30}
            y={-60}
            width={26}
            height={120}
            fill={`url(#${glintId})`}
          />
        </g>
      )}
    </svg>
  );
}

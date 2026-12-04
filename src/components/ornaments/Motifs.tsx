import type { SVGProps } from "react";

type MotifProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  color?: string;
};

/** A single castle tier: upturned roof over a small body with a lit window. (花城) */
export function CastleRoof({ size = 40, color = "currentColor", ...rest }: MotifProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path
        d="M6 46 Q24 52 50 52 Q76 52 94 46 Q72 40 64 22 L36 22 Q28 40 6 46Z M33 23 L37 14 L41 23Z M59 23 L63 14 L67 23Z"
        fill={color}
      />
      <path d="M22 52 Q50 58 78 52 L80 60 Q50 66 20 60Z" fill={color} opacity={0.55} />
      <rect x="30" y="60" width="40" height="30" fill={color} />
      <rect x="45" y="68" width="10" height="14" rx="2" fill="var(--color-horizon-gold)" />
    </svg>
  );
}

/** A loose ribbon of silk falling in two soft curves: grace (優). */
export function Ribbon({ size = 40, color = "currentColor", ...rest }: MotifProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path
        d="M12 30 C 34 6, 52 46, 72 26 C 82 16, 90 20, 92 26 C 80 22, 74 40, 58 46 C 40 52, 30 30, 12 30Z"
        fill={color}
      />
      <path
        d="M20 66 C 40 46, 56 82, 76 62 C 84 54, 90 58, 92 62 C 80 60, 74 76, 58 80 C 42 84, 34 66, 20 66Z"
        fill={color}
        opacity={0.6}
      />
    </svg>
  );
}

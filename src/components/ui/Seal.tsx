import { useId } from "react";
import { cn } from "@/lib/cn";

type SealProps = {
  size?: number;
  className?: string;
  /** The two characters carved into the seal, top to bottom. */
  text?: string;
};

/**
 * The red square 花城 seal (落款). The slightly ragged edge comes from a displacement filter,
 * like ink pressed unevenly into paper.
 */
export function Seal({ size = 56, className, text = "花城" }: SealProps) {
  const id = useId().replace(/:/g, "");
  const filterId = `seal-ink-${id}`;
  const chars = Array.from(text);

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="3.2" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <rect x="4" y="4" width="92" height="92" rx="7" fill="var(--color-seal)" />
        <rect
          x="11"
          y="11"
          width="78"
          height="78"
          rx="3"
          fill="none"
          stroke="var(--color-jasmine)"
          strokeWidth="2.4"
          opacity="0.9"
        />
        {chars.map((c, i) => (
          <text
            key={i}
            x="50"
            y={chars.length === 1 ? 66 : 47 + i * 34}
            textAnchor="middle"
            fontFamily="var(--font-mincho)"
            fontWeight="700"
            fontSize={chars.length === 1 ? 52 : 34}
            fill="var(--color-jasmine)"
          >
            {c}
          </text>
        ))}
      </g>
    </svg>
  );
}

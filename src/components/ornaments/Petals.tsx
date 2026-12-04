import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { JASMINE_PETAL_PATH, Jasmine } from "./Jasmine";

type PetalsProps = {
  /** How many petals drift at once (kept small on purpose). */
  count?: number;
  className?: string;
  /** Petal colour. */
  color?: string;
};

/** Deterministic pseudo-random numbers so server and client render identical markup. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Jasmine petals drifting down through their container. Pure CSS animation, no JavaScript;
 * hidden entirely when the visitor prefers reduced motion.
 */
export function Petals({
  count = 14,
  className,
  color = "var(--petal-color, var(--color-jasmine))",
}: PetalsProps) {
  const rand = seeded(20260417);
  const petals = Array.from({ length: count }, (_, i) => ({
    left: Math.round(rand() * 100),
    delay: -(rand() * 18).toFixed(2),
    duration: (13 + rand() * 11).toFixed(2),
    size: Math.round(9 + rand() * 12),
    sway: Math.round(18 + rand() * 40),
    spin: Math.round(180 + rand() * 360) * (rand() > 0.5 ? 1 : -1),
    opacity: (0.55 + rand() * 0.4).toFixed(2),
    flower: i % 5 === 2,
  }));

  return (
    <div
      className={cn("petals pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              "--petal-delay": `${p.delay}s`,
              "--petal-duration": `${p.duration}s`,
              "--petal-sway": `${p.sway}px`,
              "--petal-spin": `${p.spin}deg`,
              opacity: p.opacity,
            } as CSSProperties
          }
        >
          <span className="petal-inner">
            {p.flower ? (
              <Jasmine size={p.size + 6} color={color} />
            ) : (
              <svg viewBox="-14 -48 28 46" width={p.size * 0.6} height={p.size} focusable="false">
                <path d={JASMINE_PETAL_PATH} fill={color} />
              </svg>
            )}
          </span>
        </span>
      ))}
    </div>
  );
}

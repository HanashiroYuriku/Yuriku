import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

// [left %, top %, drift x px, drift y px, seconds per drift, delay s]
const FIREFLIES: Array<[number, number, number, number, number, number]> = [
  [12, 62, 26, -18, 9, 0],
  [21, 78, -20, -26, 11, -3],
  [30, 55, 18, 22, 10, -6],
  [38, 84, 24, -14, 12, -1.5],
  [62, 80, -22, -20, 10, -4],
  [70, 58, 20, 18, 13, -7],
  [79, 74, -18, -24, 9, -2],
  [88, 60, 22, -16, 11, -5],
  [50, 90, -16, -22, 12, -8],
  [6, 86, 20, -12, 10, -9],
];

/**
 * The first few of the evening, over Works, clear of the tanzaku and drifting upwards as if
 * rising from the footer's field: three under the tanzaku, and on a wide screen two more out
 * at the sides (on a phone the tanzaku fill the width, so those are hidden).
 */
const DUSK_FIREFLIES: Array<[number, number, number, number, number, number]> = [
  [27, 95, 18, -24, 11, -4],
  [74, 93, -14, -28, 12, -8],
  [52, 97, -12, -22, 13, -1],
  [9, 74, 14, -26, 12, -2],
  [91, 80, -16, -22, 13, -6],
];

/**
 * Fireflies (蛍), each glowing and fading on its own beat. `night` is the full swarm wandering
 * low over the footer; `dusk` is the few that have come out over Works, smaller and fainter.
 * Motion is transform and opacity only; the last few are hidden on small screens.
 */
export function Fireflies({
  className,
  time = "night",
}: {
  className?: string;
  time?: "night" | "dusk";
}) {
  const flies = time === "dusk" ? DUSK_FIREFLIES : FIREFLIES;
  const shownOnPhones = time === "dusk" ? 3 : 6;
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      {flies.map(([x, y, dx, dy, dur, delay], i) => (
        <span
          key={i}
          className={cn(
            "firefly",
            time === "dusk" && "firefly--faint",
            i >= shownOnPhones && "max-sm:hidden",
          )}
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              "--ff-x": `${dx}px`,
              "--ff-y": `${dy}px`,
              "--ff-dur": `${dur}s`,
              "--ff-delay": `${delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

// [left %, top %, delay s]: three stars sharing one long cycle, so one falls now and then
const SHOOTING: Array<[number, number, number]> = [
  [78, 8, 2],
  [52, 4, 9],
  [92, 22, 15],
];

/** Now and then a star falls across the footer's sky, down and to the left. */
export function ShootingStars({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      {SHOOTING.map(([x, y, delay], i) => (
        <span
          key={i}
          className="shooting-star"
          style={{ left: `${x}%`, top: `${y}%`, "--shoot-delay": `${delay}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Fixed positions (in % of the container) so the sky looks the same on every render. */
const STARS: Array<[x: number, y: number, r: number]> = [
  [6, 12, 1.2],
  [14, 30, 0.8],
  [22, 8, 1],
  [31, 22, 0.7],
  [44, 6, 1.1],
  [52, 18, 0.8],
  [63, 9, 0.9],
  [71, 26, 0.7],
  [79, 5, 1.2],
  [88, 16, 0.9],
  [94, 34, 0.7],
  [38, 34, 0.6],
  [58, 32, 0.6],
];

/** A few faint stars and the bright evening star (宵の明星) high in the dusk sky. */
export function Stars({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden="true">
      {STARS.map(([x, y, r], i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-jasmine"
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              width: `${r * 3}px`,
              height: `${r * 3}px`,
              opacity: 0.35 + r * 0.35,
              animationDelay: `${(i * 0.83) % 4}s`,
            } as CSSProperties
          }
        />
      ))}
      <span className="twinkle absolute top-[13%] left-[84%] size-1.5 rounded-full bg-white shadow-[0_0_12px_4px_rgb(251_248_240/0.6)]" />
    </div>
  );
}

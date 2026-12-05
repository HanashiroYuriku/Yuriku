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

/**
 * Stars coming out as the sky darkens (the `.dusk-fall` between Projects and Works): none on the
 * paper, a few faint ones where the lavender turns violet, more and brighter towards the night.
 * [x %, y %, size px]. Only every third one twinkles, to keep the running animations few.
 */
const FIRST_STARS: Array<[x: number, y: number, size: number]> = [
  [18, 48, 1.5],
  [83, 52, 1.5],
  [41, 57, 2],
  [9, 63, 2],
  [62, 66, 1.5],
  [92, 69, 2.5],
  [29, 73, 2.5],
  [75, 77, 2],
  [50, 81, 2.5],
  [4, 85, 2],
  [36, 88, 3],
  [88, 90, 2.5],
  [57, 94, 2],
  [22, 96, 2.5],
];

/** How bright a star is at depth y (%): it starts to show near the middle of the fall. */
const glowAt = (y: number) => Math.min(0.9, Math.max(0, (y - 42) / 45));

/** The stars of the dusk fall, and the first star of the evening (一番星) above the rest. */
export function FirstStars({ className }: { className?: string }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {FIRST_STARS.map(([x, y, size], i) => (
        <span
          key={i}
          className={cn("absolute rounded-full bg-jasmine", i % 3 === 2 && "twinkle")}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${size}px`,
            height: `${size}px`,
            opacity: glowAt(y),
            animationDelay: `${(i * 0.9) % 4}s`,
          }}
        />
      ))}
      {/* 一番星: the first star, already bright while the sky is still violet */}
      <span className="twinkle absolute top-[60%] left-[70%] size-1.5 rounded-full bg-white shadow-[0_0_10px_3px_rgb(251_248_240/0.55)] [animation-delay:-1.5s]" />
    </div>
  );
}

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

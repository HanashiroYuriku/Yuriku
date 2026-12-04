import { useId } from "react";
import { cn } from "@/lib/cn";

type MoonProps = {
  className?: string;
};

/**
 * The rising full moon (月) over the castle: a pale gold disc with faint maria, a soft halo
 * and a thin wisp of cloud drifting across it. Decorative only.
 *
 * Size it with a width class on `className`; the halo and cloud scale with it. The halo
 * breathes and the cloud drifts with CSS transforms and opacity only, so both stay on the
 * compositor; both stop under reduced motion (see globals.css).
 */
export function Moon({ className }: MoonProps) {
  const id = useId().replace(/:/g, "");
  const discId = `moon-disc-${id}`;
  const shadeId = `moon-shade-${id}`;

  return (
    <div aria-hidden="true" className={cn("pointer-events-none aspect-square", className)}>
      <div className="relative size-full">
        {/* halo: a plain gradient, cheaper than an SVG blur */}
        <div className="moon-halo absolute -inset-[90%] rounded-full bg-[radial-gradient(circle,rgb(255_241_214/0.5)_0%,rgb(246_217_168/0.18)_32%,transparent_62%)]" />

        <svg viewBox="-50 -50 100 100" className="relative size-full overflow-visible">
          <defs>
            <radialGradient id={discId} cx="0.38" cy="0.34" r="0.75">
              <stop offset="0" stopColor="#fffaf0" />
              <stop offset="0.55" stopColor="#fbefd6" />
              <stop offset="1" stopColor="#f0d6a6" />
            </radialGradient>
            {/* a gentle shadow on the lower right, so the disc reads as a sphere */}
            <radialGradient id={shadeId} cx="0.3" cy="0.28" r="0.9">
              <stop offset="0.55" stopColor="#b9a6e0" stopOpacity="0" />
              <stop offset="1" stopColor="#8670c6" stopOpacity="0.35" />
            </radialGradient>
          </defs>
          <circle r="46" fill={`url(#${discId})`} />
          {/* maria: the darker "seas" on the moon's face */}
          <g fill="#dcc398" opacity="0.24">
            <ellipse cx="-14" cy="-12" rx="13" ry="10" transform="rotate(-20 -14 -12)" />
            <ellipse cx="6" cy="-20" rx="8" ry="6" />
            <ellipse cx="12" cy="4" rx="11" ry="14" transform="rotate(25 12 4)" />
            <ellipse cx="-8" cy="16" rx="9" ry="7" />
            <circle cx="22" cy="-6" r="4" />
            <circle cx="-26" cy="8" r="3.2" />
          </g>
          <circle r="46" fill={`url(#${shadeId})`} />
          <circle r="46" fill="none" stroke="#fffaf0" strokeOpacity="0.7" strokeWidth="1" />
        </svg>

        {/* thin wisps of dusk cloud drifting in front, tapered at both ends */}
        <svg
          viewBox="0 0 200 40"
          className="moon-cloud absolute top-[52%] -left-[50%] w-[200%] overflow-visible"
        >
          <path
            d="M14 16 C 50 11, 92 9, 128 12 C 152 14, 172 16, 190 19 C 160 21, 120 21, 84 20 C 58 19.5, 34 18, 14 16 Z"
            fill="#b9a6e0"
            opacity="0.7"
          />
          <path
            d="M52 27 C 82 23, 116 22, 146 24 C 162 25, 176 27, 186 29 C 160 30.5, 128 31, 98 30 C 80 29.5, 64 28.5, 52 27 Z"
            fill="#e9b8c8"
            opacity="0.6"
          />
          <path
            d="M2 33 C 22 30.5, 44 30, 64 31.5 C 52 33, 30 34, 2 33 Z"
            fill="#b9a6e0"
            opacity="0.45"
          />
        </svg>
      </div>
    </div>
  );
}

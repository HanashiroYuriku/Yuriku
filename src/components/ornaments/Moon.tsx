"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { SpeechCard } from "@/components/ui/SpeechCard";
import { cn } from "@/lib/cn";
import { illumination, moonPhase, moonShadowPath } from "@/lib/moon";
import { useFlash } from "@/lib/use-flash";
import type { Speech } from "@/types/content";
import { JASMINE_PETAL_PATH } from "./Jasmine";

const R = 46;
const FULL = 0.5;
const PETALS = 12;

/**
 * Tonight's phase, read once per page load in the browser. `?moon=0.5` (0 to 1) overrides it,
 * which is handy for checking how other phases look.
 */
let clientPhase: number | undefined;
function getClientPhase(): number {
  if (clientPhase === undefined) {
    const forced = new URLSearchParams(window.location.search).get("moon");
    const n = forced === null ? NaN : Number(forced);
    clientPhase = n >= 0 && n <= 1 ? n : moonPhase(new Date());
  }
  return clientPhase;
}
const subscribe = () => () => {};
const getServerPhase = () => null;

type MoonProps = {
  /** Size it with a width class; everything else scales with it. */
  className?: string;
  /** A fixed phase (0 new … 0.5 full … 1); leave out to show tonight's real moon. */
  phase?: number;
  /** A thin wisp of cloud drifting in front. */
  cloud?: boolean;
  /** Makes the moon a button: a burst of jasmine petals and these words on a little card. */
  say?: { label: string; speech: Speech };
  /** Shown under the moon when tonight's moon is (nearly) full. */
  fullMoonNote?: Speech;
};

/**
 * The moon (月): a pale gold disc with faint maria, shaded to its phase, with a soft halo and
 * an optional wisp of cloud. All motion is transform and opacity only, and stops under
 * reduced motion (see globals.css).
 *
 * The server renders a full moon; in the browser it settles on tonight's phase.
 */
export function Moon({ className, phase, cloud = true, say, fullMoonNote }: MoonProps) {
  const id = useId().replace(/:/g, "");
  const livePhase = useSyncExternalStore(subscribe, getClientPhase, getServerPhase);
  const shown = phase ?? livePhase ?? FULL;
  const lit = illumination(shown);
  const shadow = moonShadowPath(shown, R);
  const isLiveFull = phase === undefined && livePhase !== null && illumination(livePhase) >= 0.97;

  // on a click: a burst of petals (several may overlap) and a few words
  const [bursts, setBursts] = useState<number[]>([]);
  const [saying, flashSaying] = useFlash(5200);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const sayIt = () => {
    const burst = Date.now();
    setBursts((b) => [...b, burst]);
    flashSaying();
    timers.current.push(
      window.setTimeout(() => setBursts((b) => b.filter((x) => x !== burst)), 1800),
    );
  };

  return (
    <div
      aria-hidden={say ? undefined : true}
      className={cn("group/moon aspect-square", !say && "pointer-events-none", className)}
    >
      <div className="relative size-full">
        {/* halo: a plain gradient, cheaper than an SVG blur; fainter for a thin moon */}
        {/* opacity rounded, so the server and the browser write the same style attribute */}
        <div
          className="moon-glow absolute -inset-[90%]"
          style={{ opacity: Math.round((0.25 + 0.75 * lit) * 100) / 100 }}
        >
          <div className="moon-halo size-full rounded-full bg-[radial-gradient(circle,rgb(255_241_214/0.5)_0%,rgb(246_217_168/0.18)_32%,transparent_62%)]" />
        </div>

        <svg
          viewBox="-50 -50 100 100"
          aria-hidden="true"
          className="relative size-full overflow-visible transition-transform duration-700 ease-(--ease-soft) group-hover/moon:scale-105"
        >
          <defs>
            <radialGradient id={`moon-disc-${id}`} cx="0.38" cy="0.34" r="0.75">
              <stop offset="0" stopColor="#fffaf0" />
              <stop offset="0.55" stopColor="#fbefd6" />
              <stop offset="1" stopColor="#f0d6a6" />
            </radialGradient>
            {/* a gentle shade on the lower right, so the disc reads as a sphere */}
            <radialGradient id={`moon-shade-${id}`} cx="0.3" cy="0.28" r="0.9">
              <stop offset="0.55" stopColor="#b9a6e0" stopOpacity="0" />
              <stop offset="1" stopColor="#8670c6" stopOpacity="0.35" />
            </radialGradient>
          </defs>
          <circle r={R} fill={`url(#moon-disc-${id})`} />
          {/* maria: the darker "seas" on the moon's face */}
          <g fill="#dcc398" opacity="0.24">
            <ellipse cx="-14" cy="-12" rx="13" ry="10" transform="rotate(-20 -14 -12)" />
            <ellipse cx="6" cy="-20" rx="8" ry="6" />
            <ellipse cx="12" cy="4" rx="11" ry="14" transform="rotate(25 12 4)" />
            <ellipse cx="-8" cy="16" rx="9" ry="7" />
            <circle cx="22" cy="-6" r="4" />
            <circle cx="-26" cy="8" r="3.2" />
          </g>
          <circle r={R} fill={`url(#moon-shade-${id})`} />
          {/* the night side, with a little earthshine left in it */}
          {shadow && <path d={shadow} fill="#231c45" opacity="0.84" />}
          <circle r={R} fill="none" stroke="#fffaf0" strokeOpacity="0.55" strokeWidth="1" />
        </svg>

        {cloud && (
          <svg
            viewBox="0 0 200 40"
            aria-hidden="true"
            className="moon-cloud pointer-events-none absolute top-[52%] -left-[50%] w-[200%] overflow-visible"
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
        )}

        {isLiveFull && fullMoonNote && (
          <p className="pointer-events-none absolute top-[108%] right-[58%] font-mincho text-[0.7rem] tracking-[0.3em] whitespace-nowrap text-horizon-gold">
            <span lang="ja">{fullMoonNote.ja}</span>
            <span className="sr-only"> ({fullMoonNote.en})</span>
          </p>
        )}

        {say && (
          <>
            <button
              type="button"
              aria-label={say.label}
              title={say.label}
              onClick={sayIt}
              className="absolute inset-[4%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            />

            {/* jasmine petals scattering from the moon; above the window, not behind it */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
              {bursts.map((burst) =>
                Array.from({ length: PETALS }, (_, i) => {
                  const angle = (i / PETALS) * Math.PI * 2 + (i % 3) * 0.21;
                  const reach = 380 + (i % 4) * 90; // in % of a petal's own size
                  return (
                    <svg
                      key={`${burst}-${i}`}
                      viewBox="-50 -50 100 100"
                      className="moon-petal absolute top-[36%] left-[36%] w-[28%]"
                      style={
                        {
                          "--dx": `${Math.cos(angle) * reach}%`,
                          "--dy": `${Math.sin(angle) * reach}%`,
                          "--rot": `${(i % 2 ? 1 : -1) * (160 + i * 23)}deg`,
                          animationDelay: `${(i % 4) * 40}ms`,
                        } as CSSProperties
                      }
                    >
                      <path d={JASMINE_PETAL_PATH} transform="translate(0 24)" fill="#fffdf7" />
                    </svg>
                  );
                }),
              )}
            </div>

            {/* what Yuriku says about the moon, for a few seconds */}
            <SpeechCard
              open={saying}
              speech={say.speech}
              tail="top-left"
              className="absolute top-[112%] left-0 max-w-[17rem] md:left-[35%]"
            />
          </>
        )}
      </div>
    </div>
  );
}

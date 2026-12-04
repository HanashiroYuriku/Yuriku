"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/cn";
import { illumination, moonPhase, moonShadowPath } from "@/lib/moon";
import { isHarvestMoonSeason, today } from "@/lib/season";
import { speak } from "@/lib/speech";
import type { Speech } from "@/types/content";
import { JASMINE_PETAL_PATH } from "./Jasmine";

const R = 46;
const FULL = 0.5;
const PETALS = 12;

/**
 * Tonight's phase, read once per page load in the browser. `?moon=0.5` (0 to 1) overrides it,
 * which is handy for checking how other phases look; `?date=…` moves "tonight" (lib/season).
 */
let clientPhase: number | undefined;
function getClientPhase(): number {
  if (clientPhase === undefined) {
    const forced = new URLSearchParams(window.location.search).get("moon");
    const n = forced === null ? NaN : Number(forced);
    clientPhase = n >= 0 && n <= 1 ? n : moonPhase(today());
  }
  return clientPhase;
}
let clientHarvest: boolean | undefined;
function getClientHarvest(): boolean {
  clientHarvest ??= isHarvestMoonSeason(today());
  return clientHarvest;
}
const subscribe = () => () => {};
const getServerPhase = () => null;
const getServerHarvest = () => false;

type MoonProps = {
  /** Size it with a width class; everything else scales with it. */
  className?: string;
  /** A fixed phase (0 new … 0.5 full … 1); leave out to show tonight's real moon. */
  phase?: number;
  /** A thin wisp of cloud drifting in front. */
  cloud?: boolean;
  /**
   * Makes the moon a button: a burst of jasmine petals, and Yuriku says these words in her
   * own speech bubble (see lib/speech).
   */
  say?: { label: string; speech: Speech };
  /**
   * Makes the moon a button of another kind: a star falls from beside it, and this note
   * appears under it in a light hand, then fades. For the footer, far from Yuriku herself.
   */
  wish?: { label: string; note: Speech };
  /** Shown under the moon when tonight's moon is (nearly) full. */
  fullMoonNote?: Speech;
  /** Shown instead on the full moon of mid-autumn, 中秋の名月. */
  harvestMoonNote?: Speech;
};

const WISH_MS = 2600;

/**
 * The moon (月): a pale gold disc with faint maria, shaded to its phase, with a soft halo and
 * an optional wisp of cloud. All motion is transform and opacity only, and stops under
 * reduced motion (see globals.css).
 *
 * The server renders a full moon; in the browser it settles on tonight's phase.
 */
export function Moon({
  className,
  phase,
  cloud = true,
  say,
  wish,
  fullMoonNote,
  harvestMoonNote,
}: MoonProps) {
  const id = useId().replace(/:/g, "");
  const livePhase = useSyncExternalStore(subscribe, getClientPhase, getServerPhase);
  const shown = phase ?? livePhase ?? FULL;
  const lit = illumination(shown);
  const shadow = moonShadowPath(shown, R);
  const isLiveFull = phase === undefined && livePhase !== null && illumination(livePhase) >= 0.97;
  const isHarvest = useSyncExternalStore(subscribe, getClientHarvest, getServerHarvest);
  const moonNote = isHarvest && harvestMoonNote ? harvestMoonNote : fullMoonNote;

  // on a click: a burst of petals (several may overlap), and Yuriku says something about it
  const [bursts, setBursts] = useState<number[]>([]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const sayIt = () => {
    const burst = Date.now();
    setBursts((b) => [...b, burst]);
    if (say) speak(say.speech);
    timers.current.push(
      window.setTimeout(() => setBursts((b) => b.filter((x) => x !== burst)), 1800),
    );
  };

  // or, on a click: a falling star (several may overlap) and the wish note, shown afresh
  const [stars, setStars] = useState<number[]>([]);
  const [noteId, setNoteId] = useState<number | null>(null);
  const wishIt = () => {
    const star = Date.now();
    setStars((s) => [...s, star]);
    setNoteId(star);
    timers.current.push(
      window.setTimeout(() => setStars((s) => s.filter((x) => x !== star)), 1400),
      window.setTimeout(() => setNoteId((n) => (n === star ? null : n)), WISH_MS),
    );
  };
  // the label also tells whether the moon is a button at all
  const actionLabel = say?.label ?? wish?.label;

  return (
    <div
      aria-hidden={actionLabel ? undefined : true}
      className={cn("group/moon aspect-square", !actionLabel && "pointer-events-none", className)}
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

        {isLiveFull && moonNote && (
          <p className="pointer-events-none absolute top-[108%] right-[58%] font-mincho text-[0.7rem] tracking-[0.3em] whitespace-nowrap text-horizon-gold">
            <span lang="ja">{moonNote.ja}</span>
            <span className="sr-only"> ({moonNote.en})</span>
          </p>
        )}

        {actionLabel && (
          <button
            type="button"
            aria-label={actionLabel}
            title={actionLabel}
            onClick={say ? sayIt : wishIt}
            className="absolute inset-[4%] cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          />
        )}

        {wish && (
          <>
            {/* the falling stars start beside the moon and cross down to the left */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {stars.map((star) => (
                <span key={star} className="moon-wish-star absolute top-[40%] right-[110%]" />
              ))}
            </div>
            <p
              role="status"
              className="pointer-events-none absolute top-[118%] right-0 text-right whitespace-nowrap"
            >
              {noteId !== null && (
                <span key={noteId} className="moon-wish-note block">
                  <span
                    lang="ja"
                    className="block font-mincho text-xs tracking-[0.2em] text-horizon-gold"
                  >
                    {wish.note.ja}
                  </span>
                  <span className="block font-hand text-sm text-lavender">{wish.note.en}</span>
                </span>
              )}
            </p>
          </>
        )}

        {say && (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}

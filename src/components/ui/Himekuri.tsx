"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { speak } from "@/lib/speech";
import { getServerTonight, getTonight, subscribeTonight, type Tonight } from "@/lib/tonight";
import type { SiteContent } from "@/types/content";

type HimekuriProps = {
  calendar: SiteContent["hero"]["calendar"];
  className?: string;
};

const TEAR_MS = 1700;

/** The day's colour on the sheet, as on a real 日めくり: red for Sunday, blue for Saturday. */
function dayColour(weekday: number) {
  if (weekday === 0) return "text-seal";
  if (weekday === 6) return "text-[#3b4f9a]";
  return "text-ink";
}

/** One page of the pad: the month on the band, the day large, the weekday, tonight below. */
function Page({
  tonight,
  calendar,
}: {
  tonight: Tonight | null;
  calendar: HimekuriProps["calendar"];
}) {
  if (!tonight) return null;
  const month = calendar.months[tonight.month];
  const weekday = calendar.weekdays[tonight.weekday];
  const time = calendar.times[tonight.time];
  const moon = calendar.moons[tonight.moon];
  return (
    <>
      <span
        lang="ja"
        aria-hidden="true"
        className="block pt-1.5 font-mincho text-[0.6rem] tracking-[0.3em] text-ink-soft sm:text-[0.7rem]"
      >
        {month.ja}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          // lining figures: Cormorant's default old-style 3, 4, 5, 7 and 9 dip below the
          // baseline and ran into the weekday
          "block font-display text-[2.4rem] leading-[0.95] font-semibold lining-nums sm:text-5xl",
          dayColour(tonight.weekday),
        )}
      >
        {tonight.day}
      </span>
      <span
        lang="ja"
        aria-hidden="true"
        className={cn(
          "block font-mincho text-[0.6rem] tracking-[0.15em] sm:text-[0.68rem]",
          dayColour(tonight.weekday),
        )}
      >
        {weekday.ja}
      </span>
      <span
        lang="ja"
        aria-hidden="true"
        className="mx-1.5 mt-1 block border-t border-dashed border-gold/60 pt-1 pb-1.5 font-mincho text-[0.5rem] tracking-[0.1em] whitespace-nowrap text-violet sm:text-[0.58rem]"
      >
        {time.ja}・{moon.ja}
      </span>
    </>
  );
}

/**
 * A tear-off day calendar (日めくりカレンダー) hanging on a string beside the window: today
 * from the visitor's own clock (lib/tonight). Pressing it tears the top page away; underneath
 * is the same day, of course, and Yuriku says so.
 *
 * The server cannot know the date, so it renders an invisible blank pad of the same size; the
 * calendar fades in, already filled in, once the page runs in the browser. Nothing moves. The torn page is a copy that falls (transform and opacity only),
 * hidden under reduced motion.
 */
export function Himekuri({ calendar, className }: HimekuriProps) {
  const tonight = useSyncExternalStore(subscribeTonight, getTonight, getServerTonight);
  const [torn, setTorn] = useState<number[]>([]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const tear = () => {
    const page = Date.now();
    setTorn((t) => [...t, page]);
    speak(calendar.tear.speech);
    timers.current.push(
      window.setTimeout(() => setTorn((t) => t.filter((x) => x !== page)), TEAR_MS),
    );
  };

  const said =
    tonight &&
    `${calendar.weekdays[tonight.weekday].en}, ${calendar.months[tonight.month].en} ${tonight.day} · ${calendar.times[tonight.time].en} · ${calendar.moons[tonight.moon].en}`;

  return (
    <div
      className={cn(
        "sway transition-opacity duration-700 ease-(--ease-soft)",
        !tonight && "opacity-0",
        className,
      )}
    >
      {/* the nail and the string it hangs from */}
      <span aria-hidden="true" className="mx-auto block size-1.5 rounded-full bg-gold/80" />
      <span aria-hidden="true" className="mx-auto block h-3 w-[1.5px] bg-thread" />
      <button
        type="button"
        onClick={tear}
        title={calendar.tear.label}
        className="himekuri group relative block w-full cursor-pointer rounded-[3px] text-center focus-visible:outline-offset-4"
      >
        {/* the binding along the top, with its two holes */}
        <span
          aria-hidden="true"
          className="relative z-10 flex h-2.5 items-center justify-center gap-4 rounded-t-[3px] bg-twilight"
        >
          <span className="size-1 rounded-full bg-night ring-1 ring-gold/50" />
          <span className="size-1 rounded-full bg-night ring-1 ring-gold/50" />
        </span>
        {/* the top page, and under it the rest of the pad (its edges are the shadow) */}
        <span className="himekuri-page relative block min-h-[5.6rem] sm:min-h-[6.9rem]">
          <Page tonight={tonight} calendar={calendar} />
          {said && <span className="sr-only">{said}. </span>}
          <span className="sr-only">{calendar.tear.label}</span>
        </span>
        {/* pages torn away, falling */}
        {torn.map((page) => (
          <span
            key={page}
            aria-hidden="true"
            className="himekuri-page himekuri-torn absolute inset-x-0 top-2.5 block min-h-[5.6rem] sm:min-h-[6.9rem]"
          >
            <Page tonight={tonight} calendar={calendar} />
          </span>
        ))}
      </button>
    </div>
  );
}

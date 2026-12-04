"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { dayInKanji, getServerTonight, getTonight, subscribeTonight } from "@/lib/tonight";
import type { SiteContent } from "@/types/content";

type CastleCalendarProps = {
  calendar: SiteContent["hero"]["calendar"];
  className?: string;
};

/**
 * The castle's calendar (和暦 in spirit): today in the old month names, the hour in words and
 * the moon's name, such as 「師走四日 · 宵 · 三日月」, from the visitor's own clock. The server
 * cannot know it, so the line's height is held empty until the browser fills it in, and the
 * layout never moves.
 */
export function CastleCalendar({ calendar, className }: CastleCalendarProps) {
  const tonight = useSyncExternalStore(subscribeTonight, getTonight, getServerTonight);
  const month = tonight && calendar.months[tonight.month];
  const time = tonight && calendar.times[tonight.time];
  const moon = tonight && calendar.moons[tonight.moon];

  return (
    <p className={cn("min-h-12", className)}>
      {tonight && month && time && moon && (
        <span className="block animate-rise">
          <span lang="ja" className="block font-mincho text-sm tracking-[0.3em] text-horizon-gold">
            {month.ja}
            {dayInKanji(tonight.day)}
            <span aria-hidden="true" className="mx-2 text-gold/70">
              ·
            </span>
            {time.ja}
            <span aria-hidden="true" className="mx-2 text-gold/70">
              ·
            </span>
            {moon.ja}
          </span>
          <span className="mt-1 block text-xs tracking-wide text-lavender">
            {month.en} {tonight.day} · {time.en} · {moon.en}
          </span>
        </span>
      )}
    </p>
  );
}

import { illumination, moonPhase } from "./moon";
import { isHarvestMoonSeason, today } from "./season";
import type { MoonName, TimeOfDay } from "@/types/content";

/**
 * What the visitor's own clock and calendar say tonight, read once per page load in the
 * browser and shared by the moon, the hero's calendar line and the favicon. The server knows
 * none of it, so components read these through useSyncExternalStore with a server value of
 * null and fill in after hydration.
 *
 * Previewing: `?date=07-07` moves the day (lib/season), `?moon=0.5` forces the phase.
 */
export type Tonight = {
  month: number; // 0–11
  day: number; // 1–31
  time: TimeOfDay;
  phase: number; // 0 new … 0.5 full … 1
  moon: MoonName;
  harvest: boolean;
};

let cached: Tonight | undefined;

/** Tonight, computed once and then the same object, as useSyncExternalStore needs. */
export function getTonight(): Tonight {
  if (cached) return cached;
  const now = today();
  const forced = new URLSearchParams(window.location.search).get("moon");
  const n = forced === null ? NaN : Number(forced);
  const phase = n >= 0 && n <= 1 ? n : moonPhase(now);
  cached = {
    month: now.getMonth(),
    day: now.getDate(),
    time: timeOfDay(now.getHours()),
    phase,
    moon: moonName(phase),
    harvest: isHarvestMoonSeason(now),
  };
  return cached;
}

/** For useSyncExternalStore: tonight never changes during a visit. */
export const subscribeTonight = () => () => {};
export const getServerTonight = () => null;

/** The hour in words, as a Japanese evening is spoken of. Night begins at 19, as in the sky. */
export function timeOfDay(hour: number): TimeOfDay {
  if (hour >= 5 && hour < 10) return "asa";
  if (hour >= 10 && hour < 16) return "hiru";
  if (hour >= 16 && hour < 19) return "yugure";
  if (hour >= 19 && hour < 23) return "yoi";
  return "yofuke";
}

/** The moon's traditional name for its age in days (a full moon as the moon itself shows it). */
export function moonName(phase: number): MoonName {
  if (illumination(phase) >= 0.97) return "mangetsu";
  const age = phase * 29.53;
  if (age < 1.5 || age >= 28) return "shingetsu";
  if (age < 5) return "mikazuki";
  if (age < 9.5) return "jogen";
  if (age < 14) return "jusanya";
  if (age < 17.5) return "izayoi";
  if (age < 24) return "kagen";
  return "ariake";
}

const DIGITS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九"];

/** 4 → 四日, 10 → 十日, 21 → 二十一日: the day of the month in kanji. */
export function dayInKanji(day: number): string {
  const tens = Math.floor(day / 10);
  const ones = day % 10;
  return (tens > 1 ? DIGITS[tens] : "") + (tens ? "十" : "") + DIGITS[ones] + "日";
}

"use client";

import { useSyncExternalStore } from "react";
import type { Speech } from "@/types/content";

/**
 * What Yuriku is saying right now, and where. Anything on the page may make her speak:
 * pressing her or the moon (she answers in the hero), or pressing a 花城 seal (she answers
 * beside that seal). Each speech bubble listens for its own place, so only one bubble shows
 * and screen readers hear the line once. Speaking again replaces the words and restarts the
 * clock.
 */
type SpeechState = {
  /** The words, or null when she is quiet. */
  speech: Speech | null;
  /** Which bubble shows them: "hero", or the id of a seal. */
  at: string;
  /** True for a moment after a new line: the speaker bounces (or the seal stamps). */
  bouncing: boolean;
  /** Changes with every new line, so the bubble can animate in again. */
  id: number;
};

/** The bubble beside Yuriku in the hero. */
export const HERO = "hero";

const SPEAK_MS = 4500;
const BOUNCE_MS = 750;

let state: SpeechState = { speech: null, at: HERO, bouncing: false, id: 0 };
const listeners = new Set<() => void>();
let speakTimer: number | undefined;
let bounceTimer: number | undefined;

function set(next: Partial<SpeechState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

/**
 * Make Yuriku say something, in the bubble at `at` (the hero by default), for `ms`
 * milliseconds (longer lines, like her greeting, may stay a little longer).
 */
export function speak(speech: Speech, at: string = HERO, ms: number = SPEAK_MS) {
  window.clearTimeout(speakTimer);
  window.clearTimeout(bounceTimer);
  set({ speech, at, bouncing: true, id: state.id + 1 });
  bounceTimer = window.setTimeout(() => set({ bouncing: false }), BOUNCE_MS);
  speakTimer = window.setTimeout(() => set({ speech: null }), ms);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const getState = () => state;

/** What the bubble at `at` should show right now. */
export function useSpeech(at: string = HERO) {
  const s = useSyncExternalStore(subscribe, getState, getState);
  const here = s.at === at;
  return {
    speech: here ? s.speech : null,
    bouncing: here && s.bouncing,
    id: s.id,
  };
}

"use client";

import { useSyncExternalStore } from "react";
import type { Speech } from "@/types/content";

/**
 * What Yuriku is saying right now. Anything on the page may make her speak (pressing her, or
 * the moon); her speech bubble in the hero listens. Speaking again replaces the words and
 * restarts the clock.
 */
type SpeechState = {
  /** The words in the bubble, or null when she is quiet. */
  speech: Speech | null;
  /** True for a moment after she starts speaking: she bounces. */
  bouncing: boolean;
  /** Changes with every new line, so the bubble can animate in again. */
  id: number;
};

const SPEAK_MS = 4500;
const BOUNCE_MS = 750;

let state: SpeechState = { speech: null, bouncing: false, id: 0 };
const listeners = new Set<() => void>();
let speakTimer: number | undefined;
let bounceTimer: number | undefined;

function set(next: Partial<SpeechState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

/** Make Yuriku say something. */
export function speak(speech: Speech) {
  window.clearTimeout(speakTimer);
  window.clearTimeout(bounceTimer);
  set({ speech, bouncing: true, id: state.id + 1 });
  bounceTimer = window.setTimeout(() => set({ bouncing: false }), BOUNCE_MS);
  speakTimer = window.setTimeout(() => set({ speech: null }), SPEAK_MS);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
const getState = () => state;

/** The current line, for her speech bubble. */
export function useSpeech(): SpeechState {
  return useSyncExternalStore(subscribe, getState, getState);
}

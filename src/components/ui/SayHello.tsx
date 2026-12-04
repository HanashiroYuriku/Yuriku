"use client";

import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { speak, useSpeech } from "@/lib/speech";
import type { Speech } from "@/types/content";
import { SpeechCard } from "./SpeechCard";

type SayHelloProps = {
  /** Accessible name of the button, e.g. "Say hi to Yuriku". */
  label: string;
  /** What she says when pressed. */
  speech: Speech;
  /** Position and shape of the (invisible) button over the picture. */
  className?: string;
  /** Position of her speech bubble. */
  cardClassName?: string;
  /**
   * Said once per visit (per browser tab session), a moment after the page opens: her
   * greeting, which also hints that things here answer when touched.
   */
  greeting?: Speech;
};

const GREET_AFTER_MS = 1800;
const GREET_FOR_MS = 6500;
const GREETED_KEY = "yuriku-greeted";

/**
 * Yuriku's voice in the hero: an invisible button over her picture, and her speech bubble.
 * The bubble shows whatever she is saying (see lib/speech), whether she was pressed or
 * something else made her talk, such as the moon. While she starts a line, `data-hop` is set
 * so CSS makes her bounce (see `.hero-figure` in globals.css).
 */
export function SayHello({ label, speech, className, cardClassName, greeting }: SayHelloProps) {
  const current = useSpeech();

  // her greeting, once per visit; not if the visitor has already scrolled on, or if storage
  // is unavailable (then she simply stays quiet rather than greeting on every page load)
  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(GREETED_KEY) !== null) return;
        sessionStorage.setItem(GREETED_KEY, "1");
      } catch {
        return;
      }
      if (window.scrollY < window.innerHeight / 2) speak(greeting, undefined, GREET_FOR_MS);
    }, GREET_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [greeting]);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={label}
        data-hop={current.bouncing ? "" : undefined}
        onClick={() => speak(speech)}
        className={cn(
          "say-hello cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold/70 focus-visible:outline-dashed",
          className,
        )}
      />
      <SpeechCard
        open={current.speech !== null}
        speech={current.speech ?? speech}
        lineId={current.id}
        tail="top-left-then-bottom"
        className={cardClassName}
      />
    </>
  );
}

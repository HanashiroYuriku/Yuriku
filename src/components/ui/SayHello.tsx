"use client";

import { useEffect, useRef } from "react";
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

const GREET_AFTER_MS = 1200;
const GREET_FOR_MS = 6500;
const GREETED_KEY = "yuriku-greeted";

/**
 * Yuriku's voice in the hero: an invisible button over her picture, and her speech bubble.
 * The bubble shows whatever she is saying (see lib/speech), whether she was pressed or
 * something else made her talk, such as the moon. While she starts a line, `data-hop` is set
 * on the figure around her so CSS makes her bounce (see `.hero-figure` in globals.css).
 */
export function SayHello({ label, speech, className, cardClassName, greeting }: SayHelloProps) {
  const current = useSpeech();

  // her greeting, once per visit, a moment after she is first well in view (on phones the
  // window starts below the fold); not if storage is unavailable (then she simply stays quiet
  // rather than greeting on every page load)
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const target = button.current;
    if (!greeting || !target) return;
    try {
      if (sessionStorage.getItem(GREETED_KEY) !== null) return;
    } catch {
      return;
    }
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (!entry?.isIntersecting) return;
        timer = window.setTimeout(() => {
          observer.disconnect();
          try {
            if (sessionStorage.getItem(GREETED_KEY) !== null) return;
            sessionStorage.setItem(GREETED_KEY, "1");
          } catch {
            return;
          }
          speak(greeting, undefined, GREET_FOR_MS);
        }, GREET_AFTER_MS);
      },
      { threshold: 0.6 },
    );
    observer.observe(target);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [greeting]);

  // on the figure rather than the button: a `:has()` rule would make the browser recheck the
  // whole figure on every change
  useEffect(() => {
    button.current?.closest(".hero-figure")?.toggleAttribute("data-hop", current.bouncing);
  }, [current.bouncing]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label={label}
        title={label}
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

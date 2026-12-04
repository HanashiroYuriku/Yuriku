"use client";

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
};

/**
 * Yuriku's voice in the hero: an invisible button over her picture, and her speech bubble.
 * The bubble shows whatever she is saying (see lib/speech), whether she was pressed or
 * something else made her talk, such as the moon. While she starts a line, `data-hop` is set
 * so CSS makes her bounce (see `.hero-figure` in globals.css).
 */
export function SayHello({ label, speech, className, cardClassName }: SayHelloProps) {
  const current = useSpeech();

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
        tail="bottom-left"
        className={cardClassName}
      />
    </>
  );
}

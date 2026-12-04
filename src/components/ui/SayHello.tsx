"use client";

import { cn } from "@/lib/cn";
import { useFlash } from "@/lib/use-flash";
import type { Speech } from "@/types/content";
import { SpeechCard } from "./SpeechCard";

type SayHelloProps = {
  /** Accessible name of the button, e.g. "Say hi to Yuriku". */
  label: string;
  speech: Speech;
  /** Position and shape of the (invisible) button over the picture. */
  className?: string;
  /** Position of the speech card. */
  cardClassName?: string;
};

/**
 * An invisible button laid over an illustration: pressing it makes the character say hello
 * in a speech card, and sets `data-hop` for a moment so CSS can make her hop (see
 * `.hero-figure` in globals.css).
 */
export function SayHello({ label, speech, className, cardClassName }: SayHelloProps) {
  const [saying, flashSaying] = useFlash(4200);
  const [hopping, flashHopping] = useFlash(750);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={label}
        data-hop={hopping ? "" : undefined}
        onClick={() => {
          flashSaying();
          flashHopping();
        }}
        className={cn(
          "say-hello cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold/70 focus-visible:outline-dashed",
          className,
        )}
      />
      <SpeechCard open={saying} speech={speech} tail="bottom-left" className={cardClassName} />
    </>
  );
}

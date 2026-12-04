"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";
import { speak, useSpeech } from "@/lib/speech";
import type { Talkative } from "@/types/content";
import { Seal } from "./Seal";
import { SpeechCard } from "./SpeechCard";

type TalkingSealProps = Talkative & {
  size?: number;
  /** Placement and tilt of the seal. */
  className?: string;
  /** Position of Yuriku's speech bubble, relative to the seal. */
  cardClassName?: string;
  /** Which corner of the bubble points back at the seal. */
  tail?: "bottom-left" | "top-right";
};

/**
 * The 花城 seal as a button: pressing it stamps it down (`data-stamp`, see globals.css) and
 * Yuriku says something in a bubble beside it.
 */
export function TalkingSeal({
  label,
  speech,
  size,
  className,
  cardClassName = "absolute bottom-full left-0 mb-3 max-w-[16rem]",
  tail = "bottom-left",
}: TalkingSealProps) {
  const at = `seal-${useId()}`;
  const current = useSpeech(at);

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <button
        type="button"
        aria-label={label}
        title={label}
        data-stamp={current.bouncing ? "" : undefined}
        onClick={() => speak(speech, at)}
        className="talking-seal cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <Seal size={size} />
      </button>
      <SpeechCard
        open={current.speech !== null}
        speech={current.speech ?? speech}
        lineId={current.id}
        tail={tail}
        className={cardClassName}
      />
    </span>
  );
}

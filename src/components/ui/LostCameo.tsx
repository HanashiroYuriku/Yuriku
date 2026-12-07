"use client";

import Image from "next/image";
import { useEffect } from "react";
import { speak, useSpeech } from "@/lib/speech";
import type { Cameo } from "@/types/content";
import { SpeechCard } from "./SpeechCard";

/** A beat after the page opens, so the visitor sees her pop up rather than find her there. */
const DELAY_MS = 900;
const SPEAK_MS = 6000;
const AT = "not-found";

/**
 * Yuriku peeking out of a little round window (丸窓) on the 404 page for a moment, surprised
 * to find someone there. The row keeps its height while she is gone, so nothing moves when
 * she appears or leaves.
 */
export function LostCameo({ cameo }: { cameo: Cameo }) {
  const current = useSpeech(AT);
  const open = current.speech !== null;

  useEffect(() => {
    const timer = window.setTimeout(() => speak(cameo.says, AT, SPEAK_MS), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [cameo.says]);

  return (
    <div className="mt-8 flex min-h-24 items-end justify-center gap-2">
      {open && (
        <span
          key={current.id}
          aria-hidden="true"
          className="marumado block size-16 shrink-0 overflow-hidden rounded-full bg-jasmine shadow-lift ring-2 ring-gold"
        >
          <Image src={cameo.face.src} alt={cameo.face.alt} sizes="64px" className="size-full" />
        </span>
      )}
      <SpeechCard
        open={open}
        speech={current.speech ?? cameo.says}
        lineId={current.id}
        tail="left"
        className="max-w-[13rem] sm:max-w-[18rem]"
      />
    </div>
  );
}

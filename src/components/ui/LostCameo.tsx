"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Cameo } from "@/types/content";
import { SpeechCard } from "./SpeechCard";

/** A beat after the page opens, so the visitor sees her pop up rather than find her there. */
const DELAY_MS = 900;

/**
 * Yuriku peeking out of a little round window (丸窓) on the 404 page, surprised to find
 * someone there. She pops up a moment after the page opens and stays. The row keeps its
 * height before she comes, so nothing moves when she appears.
 */
export function LostCameo({ cameo }: { cameo: Cameo }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShown(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="mt-8 flex min-h-24 items-end justify-center gap-2">
      {shown && (
        <span
          aria-hidden="true"
          className="marumado block size-16 shrink-0 overflow-hidden rounded-full bg-jasmine shadow-lift ring-2 ring-gold"
        >
          <Image src={cameo.face.src} alt={cameo.face.alt} sizes="64px" className="size-full" />
        </span>
      )}
      <SpeechCard
        open={shown}
        speech={cameo.says}
        tail="left"
        className="max-w-[13rem] sm:max-w-[18rem]"
      />
    </div>
  );
}

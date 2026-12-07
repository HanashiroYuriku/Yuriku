"use client";

import Image from "next/image";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { speak, useSpeech } from "@/lib/speech";
import type { LanternPeek } from "@/types/content";
import { SpeechCard } from "./SpeechCard";

type PeekingLanternProps = {
  href: string;
  label: string;
  /** Opens in a new tab (a profile); otherwise a `mailto:` link. */
  external: boolean;
  peek: LanternPeek;
  /**
   * Which way her window and words reach from the lantern, so they stay on screen: the first
   * lantern's to the right, the last one's to the left, the middle one's both ways.
   */
  align: "start" | "center" | "end";
  /** The lantern itself, drawn like the others in the footer. */
  children: ReactNode;
  className?: string;
};

/** How long she waits once the visitor is back before speaking, so they see it happen. */
const BACK_DELAY_MS = 450;
const SPEAK_MS = 5000;

const PLACE = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
} as const;

/**
 * A footer lantern with Yuriku peeking out of a little round window (丸窓) above it.
 *
 * - A profile (Instagram, TikTok) opens in a new tab or its app, so anything said on the way
 *   out would go unseen: she speaks when the visitor comes back to this page instead.
 * - The mail lantern opens the mail app as any mail link does, and also copies the address
 *   (many computers have no mail app, and then nothing else would happen); she says so, or
 *   shows the address when the browser would not let it be copied.
 */
export function PeekingLantern({
  href,
  label,
  external,
  peek,
  align,
  children,
  className,
}: PeekingLanternProps) {
  const at = `lantern-${useId()}`;
  const current = useSpeech(at);
  const open = current.speech !== null;
  // set when the visitor leaves through this lantern, until they come back
  const away = useRef(false);

  useEffect(() => {
    if (!external) return;
    let timer: number | undefined;
    const onVisibility = () => {
      if (document.visibilityState !== "visible" || !away.current) return;
      away.current = false;
      timer = window.setTimeout(() => speak(peek.says, at, SPEAK_MS), BACK_DELAY_MS);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(timer);
    };
  }, [external, peek.says, at]);

  const onPress = () => {
    if (external) {
      away.current = true;
      return;
    }
    const address = href.replace(/^mailto:/, "");
    const said = () => speak(peek.says, at);
    const notSaid = () => speak(peek.notCopied ?? peek.says, at);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(address).then(said, notSaid);
    else notSaid();
  };

  const face = open && (
    <span
      key={current.id}
      aria-hidden="true"
      className="marumado block size-16 shrink-0 overflow-hidden rounded-full bg-jasmine shadow-lift ring-2 ring-gold"
    >
      <Image src={peek.face.src} alt={peek.face.alt} sizes="64px" className="size-full" />
    </span>
  );

  return (
    <span className="relative flex">
      <a
        href={href}
        title={label}
        onClick={onPress}
        // a middle click opens the profile too
        onAuxClick={external ? onPress : undefined}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={className}
      >
        {children}
      </a>
      {/* above the lantern: her face beside her words, the tail pointing at her */}
      <span
        className={cn(
          "pointer-events-none absolute bottom-full mb-1 flex items-end gap-2",
          PLACE[align],
        )}
      >
        {align === "start" && face}
        <SpeechCard
          open={open}
          speech={current.speech ?? peek.says}
          lineId={current.id}
          tail={align === "start" ? "left" : "right"}
          className="max-w-[13rem] sm:max-w-[18rem]"
        />
        {align !== "start" && face}
      </span>
    </span>
  );
}

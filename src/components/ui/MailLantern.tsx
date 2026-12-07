"use client";

import Image from "next/image";
import { useId, type ReactNode } from "react";
import { speak, useSpeech } from "@/lib/speech";
import type { SiteContent } from "@/types/content";
import { SpeechCard } from "./SpeechCard";

type MailLanternProps = {
  /** The `mailto:` link. */
  href: string;
  label: string;
  mail: SiteContent["footer"]["mail"];
  /** The lantern itself, drawn like the others in the footer. */
  children: ReactNode;
  className?: string;
};

/**
 * The footer's mail lantern. Pressing it opens the visitor's mail app as any mail link does,
 * and also copies the address: many computers have no mail app, and then nothing else would
 * happen. Yuriku peeks out of a little round window (丸窓) above the lantern and says so, or
 * shows the address when the browser would not let it be copied.
 */
export function MailLantern({ href, label, mail, children, className }: MailLanternProps) {
  const at = `mail-${useId()}`;
  const current = useSpeech(at);
  const open = current.speech !== null;

  const copy = () => {
    const address = href.replace(/^mailto:/, "");
    const said = () => speak(mail.copied, at);
    const notSaid = () => speak(mail.notCopied, at);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(address).then(said, notSaid);
    else notSaid();
  };

  return (
    <span className="relative flex">
      <a href={href} title={label} onClick={copy} className={className}>
        {children}
      </a>
      {/* above the lantern, right-aligned so it stays on screen: her words, then her face */}
      <span className="pointer-events-none absolute right-0 bottom-full mb-1 flex items-end gap-2">
        <SpeechCard
          open={open}
          speech={current.speech ?? mail.copied}
          lineId={current.id}
          tail="right"
          className="max-w-[13rem] sm:max-w-[16rem]"
        />
        {open && (
          <span
            key={current.id}
            aria-hidden="true"
            className="marumado block size-16 shrink-0 overflow-hidden rounded-full bg-jasmine shadow-lift ring-2 ring-gold"
          >
            <Image src={mail.face.src} alt={mail.face.alt} sizes="64px" className="size-full" />
          </span>
        )}
      </span>
    </span>
  );
}

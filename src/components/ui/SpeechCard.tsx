import { cn } from "@/lib/cn";
import type { Speech } from "@/types/content";
import { JaPhrases } from "./JaPhrases";

type SpeechCardProps = {
  /** Whether the card is showing. The live region itself is always there, so screen readers
   *  announce the words as they appear. */
  open: boolean;
  speech: Speech;
  /** Changes with every new line, so the card animates in again when the words change. */
  lineId?: number;
  /** Position and maximum width of the card (it is otherwise as wide as its text). */
  className?: string;
  /** Which corner the little tail points from, towards the speaker. */
  tail?: "top-left" | "top-right" | "bottom-left" | "none";
};

/** Something said aloud, in Japanese with an English line under it, on a slip of washi. */
export function SpeechCard({ open, speech, lineId, className, tail = "none" }: SpeechCardProps) {
  return (
    <div role="status" className={cn("z-20 w-max", className)}>
      {open && (
        <div
          key={lineId}
          className="relative animate-rise rounded-xl border border-gold/50 bg-jasmine washi px-4 py-3 text-left shadow-lift"
        >
          {tail !== "none" && (
            <span
              aria-hidden="true"
              className={cn(
                "absolute size-3 rotate-45 border-gold/50 bg-jasmine",
                tail === "top-right" ? "right-6" : "left-6",
                tail === "bottom-left"
                  ? "-bottom-1.5 border-r border-b"
                  : "-top-1.5 border-t border-l",
              )}
            />
          )}
          <p lang="ja" className="font-mincho text-base leading-snug text-twilight">
            <JaPhrases text={speech.ja} />
          </p>
          <p className="mt-1 font-display text-[0.95rem] leading-snug text-ink-soft italic">
            {speech.en}
          </p>
        </div>
      )}
    </div>
  );
}

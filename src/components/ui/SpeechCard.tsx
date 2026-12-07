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
  /**
   * Which corner the little tail points from, towards the speaker. "top-left-then-bottom" is
   * for a card that sits below the speaker on phones and above her from `md` up.
   */
  tail?:
    "top-left" | "top-right" | "bottom-left" | "top-left-then-bottom" | "left" | "right" | "none";
};

const TAILS = {
  "top-left": "left-6 -top-1.5 border-t border-l",
  "top-right": "right-6 -top-1.5 border-t border-l",
  "bottom-left": "left-6 -bottom-1.5 border-r border-b",
  "top-left-then-bottom":
    "left-6 -top-1.5 border-t border-l md:top-auto md:-bottom-1.5 md:border-t-0 md:border-l-0 md:border-r md:border-b",
  left: "-left-1.5 bottom-5 border-b border-l",
  right: "-right-1.5 bottom-5 border-t border-r",
} as const;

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
              className={cn("absolute size-3 rotate-45 border-gold/50 bg-jasmine", TAILS[tail])}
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

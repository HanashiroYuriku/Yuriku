import { ToriiBloom } from "@/components/ornaments/NameScenes";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  /** id for the <h2>, referenced by the section's aria-labelledby. */
  id: string;
  kanji: string;
  eyebrow: string;
  title: string;
  intro?: string;
  /** Light text for dark sections. */
  tone?: "paper" | "dusk";
  className?: string;
};

/** Eyebrow, h2 and a gold rule with a torii gate between two jasmine blossoms, over a large faint kanji. */
export function SectionHeading({
  id,
  kanji,
  eyebrow,
  title,
  intro,
  tone = "paper",
  className,
}: SectionHeadingProps) {
  const dusk = tone === "dusk";
  return (
    <Reveal className={cn("relative mx-auto max-w-2xl text-center", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 font-mincho text-[clamp(3.5rem,20vw,8rem)] leading-none font-bold tracking-[0.15em] whitespace-nowrap select-none sm:-top-14",
          dusk ? "text-lavender/10" : "text-violet/[0.07]",
        )}
      >
        {kanji}
      </span>
      <p
        className={cn(
          "relative text-xs font-medium tracking-[0.25em] uppercase",
          dusk ? "text-horizon-gold" : "text-jade-deep",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "relative mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl",
          dusk ? "text-jasmine" : "text-twilight",
        )}
      >
        {title}
      </h2>
      <div className="relative mt-5 flex items-end justify-center gap-3" aria-hidden="true">
        <span className="h-px w-14 bg-linear-to-r from-transparent to-gold sm:w-20" />
        <ToriiBloom
          className={cn("h-auto w-16 shrink-0", dusk ? "text-horizon-gold" : "text-gold")}
        />
        <span className="h-px w-14 bg-linear-to-l from-transparent to-gold sm:w-20" />
      </div>
      {intro && (
        <p
          className={cn(
            "relative mt-5 text-base leading-relaxed",
            dusk ? "text-lavender" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}

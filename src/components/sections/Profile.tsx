import Image from "next/image";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { WashiSheet } from "@/components/ui/WashiSheet";
import { Reveal } from "@/components/ui/Reveal";
import { JaPhrases } from "@/components/ui/JaPhrases";
import { TalkingSeal } from "@/components/ui/TalkingSeal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent, Talkative } from "@/types/content";

/** Character card: the portrait in a round moon window (丸窓) beside a short list of facts. */
export function Profile({
  section,
  seal,
}: {
  section: SiteContent["profile"];
  /** The seal beside the motto answers when pressed. */
  seal: Talkative;
}) {
  const headingId = `${section.id}-title`;
  const { portrait } = section;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper skip-offscreen relative overflow-hidden bg-mist washi px-5 py-20 [--est-height:1170px] sm:px-6 sm:py-28 sm:[--est-height:1020px] md:[--est-height:820px] lg:[--est-height:680px]"
    >
      <JasmineKamon
        size={420}
        detailed
        className="pointer-events-none absolute -top-24 -right-32 text-lavender/25"
      />
      <JasmineKamon
        size={260}
        detailed
        className="pointer-events-none absolute -bottom-20 -left-24 hidden -rotate-12 text-lavender/20 md:block"
      />
      <SectionHeading
        id={headingId}
        kanji={section.kanji}
        eyebrow={section.eyebrow}
        title={section.title}
        intro={section.intro}
      />

      <Reveal className="mx-auto mt-14 max-w-5xl">
        <WashiSheet className="grid items-center gap-10 p-7 sm:p-11 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* round moon window */}
          <figure className="relative mx-auto w-full max-w-[19rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-gold/60"
            />
            <div className="relative isolate aspect-square overflow-hidden rounded-full bg-linear-to-b from-mist to-jasmine shadow-lift ring-2 ring-gold">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                placeholder="blur"
                sizes="(min-width: 768px) 304px, 80vw"
                className="h-full w-full object-cover object-top mix-blend-multiply"
              />
            </div>
            {/* a short jasmine sprig resting on the lower-left rim, clear of her face */}
            <JasmineVine
              width="58%"
              outline="var(--color-gold)"
              className="pointer-events-none absolute -bottom-[2%] -left-[18%] origin-bottom-left -rotate-[34deg] drop-shadow-[0_3px_6px_rgb(43_35_80/0.2)]"
            />
            <figcaption className="sr-only">{portrait.caption}</figcaption>
          </figure>

          <div>
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs font-medium tracking-[0.2em] text-jade-deep uppercase sm:tracking-[0.25em]">
              <span lang="ja" className="font-mincho text-sm tracking-[0.2em] normal-case">
                {section.role.ja}
              </span>
              <span aria-hidden="true" className="hidden text-gold sm:inline">
                ◆
              </span>
              <span>{section.role.en}</span>
            </p>
            <dl className="mt-6 divide-y divide-gold/25 border-y border-gold/25">
              {section.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid items-baseline gap-0.5 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4"
                >
                  <dt className="flex items-baseline gap-2 text-sm text-ink-soft">
                    {fact.kanji && (
                      <span
                        lang="ja"
                        aria-hidden="true"
                        className="font-mincho text-base text-violet"
                      >
                        {fact.kanji}
                      </span>
                    )}
                    {fact.label}
                  </dt>
                  <dd className="text-[0.95rem] text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <figure className="mt-8 flex items-start gap-4">
              <TalkingSeal {...seal} size={52} className="mt-1 -rotate-3" />
              <div>
                <blockquote>
                  <p lang="ja" className="font-mincho text-xl leading-snug text-twilight">
                    <JaPhrases text={section.motto.text} />
                  </p>
                </blockquote>
                {section.motto.translation && (
                  <figcaption className="mt-1 font-display text-lg text-ink-soft italic">
                    {section.motto.translation}
                  </figcaption>
                )}
              </div>
            </figure>
          </div>
        </WashiSheet>
      </Reveal>
    </section>
  );
}

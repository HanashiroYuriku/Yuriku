import Image from "next/image";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Seal } from "@/components/ui/Seal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/types/content";

/** Character card: the portrait in a round moon window (丸窓) beside a short list of facts. */
export function Profile({ section }: { section: SiteContent["profile"] }) {
  const headingId = `${section.id}-title`;
  const { portrait } = section;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper relative overflow-hidden bg-mist washi px-5 py-20 sm:px-6 sm:py-28"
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
        <Card className="grid items-center gap-10 p-6 sm:p-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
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
            <p className="text-xs font-medium tracking-[0.2em] text-balance text-jade-deep uppercase sm:tracking-[0.25em]">
              {section.role}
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
              <Seal size={52} className="mt-1 -rotate-3" />
              <div>
                <blockquote>
                  <p lang="ja" className="font-mincho text-xl leading-snug text-twilight">
                    {/* break lines only after 、 so no phrase is split mid-word */}
                    {section.motto.text.split(/(?<=、)/).map((phrase, i) => (
                      <span key={i} className="inline-block">
                        {phrase}
                      </span>
                    ))}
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
        </Card>
      </Reveal>
    </section>
  );
}

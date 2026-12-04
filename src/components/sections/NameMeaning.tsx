import type { ReactNode } from "react";
import { Jasmine } from "@/components/ornaments/Jasmine";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Jewel } from "@/components/ornaments/Jewel";
import { CastleRoof, Ribbon } from "@/components/ornaments/Motifs";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { NameMotif, SiteContent } from "@/types/content";

const motifs: Record<NameMotif, ReactNode> = {
  castle: <CastleRoof size={40} className="text-violet" />,
  grace: <Ribbon size={40} className="text-lavender" />,
  jasmine: <Jasmine size={42} detailed color="#fff" outline="var(--color-gold)" />,
  jewel: <Jewel size={34} shimmer />,
};

/** 名の由来: one card per part of the name. */
export function NameMeaning({ section }: { section: SiteContent["nameMeaning"] }) {
  const headingId = `${section.id}-title`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper relative overflow-hidden bg-jasmine washi px-5 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-32"
    >
      {/* jasmine trailing in from the corners */}
      <JasmineVine
        width={300}
        outline="var(--color-gold)"
        className="pointer-events-none absolute top-6 -left-10 hidden w-[300px] rotate-[18deg] opacity-90 sm:block"
      />
      <JasmineVine
        width={300}
        flip
        outline="var(--color-gold)"
        className="pointer-events-none absolute -right-24 bottom-4 w-[200px] -rotate-[12deg] opacity-90 sm:-right-10 sm:w-[300px]"
      />
      <SectionHeading
        id={headingId}
        kanji={section.kanji}
        eyebrow={section.eyebrow}
        title={section.title}
        intro={section.intro}
      />
      <ol className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {section.parts.map((part, i) => (
          <Reveal as="li" key={part.kanji} delay={i * 110}>
            <Card interactive className="group h-full p-6 pt-7">
              <span
                aria-hidden="true"
                className="absolute top-0 left-6 h-1 w-12 rounded-b-full bg-linear-to-r from-gold to-horizon-gold"
              />
              <div className="flex items-start justify-between gap-3">
                <p
                  lang="ja"
                  className="font-mincho text-6xl leading-none font-bold text-twilight transition-colors duration-500 group-hover:text-violet"
                >
                  {part.kanji}
                </p>
                <div className="transition-transform duration-700 ease-(--ease-soft) group-hover:rotate-12">
                  {motifs[part.motif]}
                </div>
              </div>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-2xl text-twilight italic">{part.reading}</span>
                <span lang="ja" className="font-mincho text-sm text-ink-soft">
                  {part.kana}
                </span>
              </p>
              <h3 className="mt-1 text-sm font-semibold tracking-[0.18em] text-jade-deep uppercase">
                {part.meaning}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{part.note}</p>
            </Card>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

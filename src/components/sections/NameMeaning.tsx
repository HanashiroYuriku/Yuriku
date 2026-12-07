import type { ReactNode } from "react";
import { Jasmine } from "@/components/ornaments/Jasmine";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { CrestTile, HexTile } from "@/components/ornaments/CrestTile";
import { CastleRoof, Ribbon } from "@/components/ornaments/Motifs";
import { NameScene } from "@/components/ornaments/NameScenes";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { NameMotif, SiteContent } from "@/types/content";

/** Each card's emblem on a hexagonal tile, both in the card's own colour. */
const motifs: Record<NameMotif, ReactNode> = {
  castle: (
    <HexTile size={45} className="bg-lavender/30">
      <CastleRoof size={30} className="text-violet" />
    </HexTile>
  ),
  grace: (
    <HexTile size={45} className="bg-horizon-pink/45">
      <Ribbon size={30} className="text-[#a77fae]" />
    </HexTile>
  ),
  jasmine: (
    <HexTile size={45} className="bg-jade-light/20">
      <Jasmine
        size={32}
        detailed
        color="#fff"
        outline="var(--color-jade)"
        centerColor="var(--color-jade-light)"
      />
    </HexTile>
  ),
  jewel: <CrestTile size={36} tone="soft" />,
};

/** Each card is washed in its own colour from the bottom up, with a faint scene behind the words. */
const tones: Record<NameMotif, { wash: string; scene: string }> = {
  castle: { wash: "from-violet/14", scene: "text-violet/16" },
  grace: { wash: "from-horizon-pink/40", scene: "text-[#a77fae]/22" },
  jasmine: { wash: "from-jade-light/18", scene: "text-jade/16" },
  jewel: { wash: "from-amethyst-light/40", scene: "text-amethyst/24" },
};

/** 名の由来: one card per part of the name. */
export function NameMeaning({ section }: { section: SiteContent["nameMeaning"] }) {
  const headingId = `${section.id}-title`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper skip-offscreen relative -mt-1 overflow-hidden bg-jasmine washi px-5 pt-20 pb-24 [--est-height:1370px] sm:px-6 sm:pt-28 sm:pb-32 sm:[--est-height:820px] md:[--est-height:770px] lg:[--est-height:520px]"
    >
      {/* the paper's grain fades in below the hero's mist, so there is no seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-jasmine to-transparent"
      />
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
            <Card interactive className="group isolate h-full p-6 pt-7">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10 bg-linear-to-t via-transparent to-transparent",
                  tones[part.motif].wash,
                )}
              />
              <NameScene
                motif={part.motif}
                className={cn(
                  "pointer-events-none absolute right-0 bottom-0 -z-10 w-[88%] origin-bottom-right transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04]",
                  tones[part.motif].scene,
                )}
              />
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

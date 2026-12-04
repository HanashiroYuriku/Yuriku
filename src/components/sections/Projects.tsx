import Image from "next/image";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Jewel } from "@/components/ornaments/Jewel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent, UiCopy } from "@/types/content";

/** Formal kanji numerals (大字), used as a decorative card number. Nine is 玖, the jewel. */
const NUMERALS = ["壱", "弐", "参", "肆", "伍", "陸", "漆", "捌", "玖", "拾"];

type ProjectsProps = {
  section: SiteContent["projects"];
  labels: UiCopy["projects"];
  opensInNewTab: string;
};

/** Project cards on washi paper: number, year and status, summary, role, tags and links. */
export function Projects({ section, labels, opensInNewTab }: ProjectsProps) {
  const headingId = `${section.id}-title`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper relative overflow-hidden bg-jasmine washi px-5 py-20 sm:px-6 sm:py-28"
    >
      <JasmineVine
        width={300}
        flip
        outline="var(--color-gold)"
        className="pointer-events-none absolute top-8 -right-24 w-[200px] -rotate-[16deg] opacity-90 sm:-right-8 sm:w-[300px]"
      />
      <SectionHeading
        id={headingId}
        kanji={section.kanji}
        eyebrow={section.eyebrow}
        title={section.title}
        intro={section.intro}
      />

      {section.items.length === 0 ? (
        <p className="mt-12 text-center font-display text-xl text-ink-soft italic">
          {labels.empty}
        </p>
      ) : (
        <ul className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map((project, i) => (
            <Reveal as="li" key={project.id} delay={(i % 3) * 110}>
              <Card as="article" interactive className="group flex h-full flex-col p-6 sm:p-7">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-6 h-1 w-12 rounded-b-full bg-linear-to-r from-gold to-horizon-gold"
                />
                <div className="flex items-center justify-between gap-3">
                  <span
                    lang="ja"
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-md font-mincho text-xl font-bold text-violet ring-1 ring-violet/40 transition-colors duration-500 group-hover:bg-violet group-hover:text-jasmine"
                  >
                    {NUMERALS[i % NUMERALS.length]}
                  </span>
                  {(project.year || project.status) && (
                    <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-ink-soft uppercase">
                      {project.year && <span>{project.year}</span>}
                      {project.year && project.status && <Jewel size={10} />}
                      {project.status && <span>{project.status}</span>}
                    </p>
                  )}
                </div>

                {project.image && (
                  <div className="relative isolate mt-5 overflow-hidden rounded-lg border border-gold/30">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, 90vw"
                      className="aspect-[16/10] h-auto w-full object-cover mix-blend-multiply"
                    />
                  </div>
                )}

                <h3 className="mt-5 font-display text-2xl leading-snug text-twilight">
                  {project.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                  {project.summary}
                </p>
                {project.role && (
                  <p className="mt-4 text-sm text-ink">
                    <span className="text-jade-deep">{labels.role}</span> · {project.role}
                  </p>
                )}

                <ul aria-label={labels.tags} className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-jade/10 px-2.5 py-0.5 text-xs text-jade-deep ring-1 ring-jade/30"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.links && project.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                    {project.links.map((link) => (
                      <a
                        key={link.href + link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-violet underline decoration-gold/50 underline-offset-4 transition hover:text-twilight hover:decoration-gold"
                      >
                        {link.label}
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only"> ({opensInNewTab})</span>
                      </a>
                    ))}
                  </div>
                )}
              </Card>
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  );
}

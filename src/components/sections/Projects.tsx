import Image from "next/image";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Jewel } from "@/components/ornaments/Jewel";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Project, SiteContent, UiCopy } from "@/types/content";

/** Formal kanji numerals (大字), used as a decorative card number. Nine is 玖, the jewel. */
const DIGITS = ["壱", "弐", "参", "肆", "伍", "陸", "漆", "捌", "玖"];

/** 1 → 壱, 10 → 拾, 13 → 拾参, 20 → 弐拾, 21 → 弐拾壱 (up to 99). */
function formalNumeral(n: number): string {
  if (n < 10) return DIGITS[n - 1];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return (tens > 1 ? DIGITS[tens - 1] : "") + "拾" + (ones ? DIGITS[ones - 1] : "");
}

type ProjectsProps = {
  section: SiteContent["projects"];
  labels: UiCopy["projects"];
  opensInNewTab: string;
};

const GRID = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

/**
 * Project cards on washi paper: number, date and status, name and kind, summary, stack,
 * a foldable list of highlights, and links. The newest `section.shown` cards show at once;
 * the rest fold away under a "More projects" toggle.
 */
export function Projects({ section, labels, opensInNewTab }: ProjectsProps) {
  const headingId = `${section.id}-title`;
  const first = section.items.slice(0, section.shown);
  const rest = section.items.slice(section.shown);

  const renderCard = (project: Project, i: number) => (
    <Reveal as="li" key={project.id} delay={(i % 3) * 110}>
      <ProjectCard
        project={project}
        number={formalNumeral(i + 1)}
        labels={labels}
        opensInNewTab={opensInNewTab}
      />
    </Reveal>
  );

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
        <div className="mx-auto mt-14 max-w-6xl">
          <ul className={GRID}>{first.map((p, i) => renderCard(p, i))}</ul>

          {rest.length > 0 && (
            <details className="group/more mt-10">
              <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 rounded-full border border-gold/60 bg-jasmine/80 px-6 py-2 font-display text-lg text-twilight shadow-sm transition hover:border-gold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet [&::-webkit-details-marker]:hidden">
                <Jewel size={12} />
                {labels.more}
                <span className="text-sm text-ink-soft">({rest.length})</span>
                <span
                  aria-hidden="true"
                  className="text-violet transition-transform duration-300 group-open/more:rotate-180"
                >
                  ▾
                </span>
              </summary>
              <ul className={`${GRID} mt-10`}>
                {rest.map((p, i) => renderCard(p, i + section.shown))}
              </ul>
            </details>
          )}
        </div>
      )}
    </section>
  );
}

function ProjectCard({
  project,
  number,
  labels,
  opensInNewTab,
}: {
  project: Project;
  number: string;
  labels: UiCopy["projects"];
  opensInNewTab: string;
}) {
  return (
    <Card as="article" interactive className="group flex h-full flex-col p-6 sm:p-7">
      <span
        aria-hidden="true"
        className="absolute top-0 left-6 h-1 w-12 rounded-b-full bg-linear-to-r from-gold to-horizon-gold"
      />
      <div className="flex items-center justify-between gap-3">
        <span
          lang="ja"
          aria-hidden="true"
          className="grid h-11 min-w-11 place-items-center rounded-md px-1.5 font-mincho text-xl font-bold text-violet ring-1 ring-violet/40 transition-colors duration-500 group-hover:bg-violet group-hover:text-jasmine"
        >
          {number}
        </span>
        {(project.date || project.status) && (
          <p className="flex flex-wrap items-center justify-end gap-x-2 text-right text-xs tracking-[0.14em] text-ink-soft uppercase">
            {project.date && <span>{project.date}</span>}
            {project.date && project.status && <Jewel size={10} />}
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

      {project.category && (
        <p className="mt-5 text-xs font-medium tracking-[0.2em] text-jade-deep uppercase">
          {project.category}
        </p>
      )}
      <h3
        className={`${project.category ? "mt-1" : "mt-5"} font-display text-2xl leading-snug text-twilight`}
      >
        {project.title}
        {project.subtitle && (
          <span className="block font-sans text-sm leading-normal text-ink-soft">
            {project.subtitle}
          </span>
        )}
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{project.summary}</p>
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

      {project.features && project.features.length > 0 && (
        <details className="group/feat mt-4 text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium text-violet transition hover:text-twilight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet [&::-webkit-details-marker]:hidden">
            <span
              aria-hidden="true"
              className="text-xs transition-transform duration-300 group-open/feat:rotate-90"
            >
              ▸
            </span>
            {labels.features}
            <span className="text-ink-soft">({project.features.length})</span>
          </summary>
          <ul className="mt-1 grid gap-1 border-l border-gold/40 pl-4 text-ink-soft">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
      )}

      {((project.links && project.links.length > 0) || project.license) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          {project.links?.map((link) => (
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
          {project.license && (
            <span className="ml-auto text-xs text-ink-soft">{project.license}</span>
          )}
        </div>
      )}
    </Card>
  );
}

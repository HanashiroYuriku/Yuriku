import Image from "next/image";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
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
                <JasmineKamon size={16} className="shrink-0 text-gold" />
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

/** Status pill colours, by the lower-cased status. Unknown statuses get the quiet style. */
const STATUS_TONE: Record<string, string> = {
  ongoing: "bg-jade/10 text-jade-deep ring-jade/35",
  maintained: "bg-violet/10 text-violet ring-violet/35",
  finished: "bg-gold/15 text-gold-deep ring-gold/50",
};
const QUIET_TONE = "bg-ink/5 text-ink-soft ring-ink/15";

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
  const hasFeatures = !!project.features?.length;
  const hasLinks = !!project.links?.length;

  return (
    <Card as="article" interactive className="group flex h-full flex-col p-6 sm:p-7">
      <span
        aria-hidden="true"
        className="absolute top-0 left-6 h-1 w-12 rounded-b-full bg-linear-to-r from-gold to-horizon-gold"
      />

      {/* number and status */}
      <div className="flex items-center justify-between gap-3">
        <span
          lang="ja"
          aria-hidden="true"
          className="grid h-10 min-w-10 place-items-center rounded-md px-1.5 font-mincho text-lg font-bold text-violet ring-1 ring-violet/35 transition-colors duration-500 group-hover:bg-violet group-hover:text-jasmine"
        >
          {number}
        </span>
        {project.status && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${
              STATUS_TONE[project.status.toLowerCase()] ?? QUIET_TONE
            }`}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            {project.status}
          </span>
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

      {/* kind and date, name */}
      {(project.category || project.date) && (
        <p className="mt-5 text-xs tracking-[0.12em] text-ink-soft uppercase">
          {project.category && <span className="text-jade-deep">{project.category}</span>}
          {project.category && project.date && <span aria-hidden="true"> · </span>}
          {project.date}
        </p>
      )}
      <h3 className="mt-1.5 font-display text-[1.7rem] leading-tight text-twilight">
        {project.title}
      </h3>
      {project.subtitle && <p className="text-sm text-ink-soft">{project.subtitle}</p>}

      <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{project.summary}</p>
      {project.role && (
        <p className="mt-3 text-sm text-ink">
          <span className="text-jade-deep">{labels.role}</span> · {project.role}
        </p>
      )}

      <ul aria-label={labels.tags} className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-jade/10 px-2.5 py-0.5 text-xs text-jade-deep ring-1 ring-jade/30"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* footer: links on the left, the highlights toggle on the right */}
      {(hasLinks || hasFeatures) && (
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-x-5">
            {project.links?.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-violet underline decoration-gold/50 underline-offset-4 transition hover:text-twilight hover:decoration-gold"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> ({opensInNewTab})</span>
              </a>
            ))}
          </div>

          {hasFeatures && (
            // The list opens as a sheet over this card only, so the cards beside it keep
            // their height. The panel is positioned against the card (the nearest positioned
            // ancestor); the toggle stays above it so it can close it again.
            <details className="group/feat">
              <summary className="relative z-10 inline-flex min-h-9 cursor-pointer list-none items-center gap-1.5 rounded-full border border-violet/30 bg-jasmine/70 px-3.5 text-sm font-medium text-violet transition select-none hover:border-violet/60 hover:bg-white [&::-webkit-details-marker]:hidden">
                <span className="group-open/feat:hidden">
                  {labels.features}{" "}
                  <span className="text-ink-soft">({project.features!.length})</span>
                </span>
                <span className="hidden group-open/feat:inline">{labels.close}</span>
                <span
                  aria-hidden="true"
                  className="text-base leading-none transition-transform duration-300 group-open/feat:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="absolute inset-0 z-[5] flex flex-col overflow-y-auto bg-jasmine washi p-6 pb-24 sm:p-7 sm:pb-24">
                <p className="flex items-baseline justify-between gap-3 border-b border-gold/30 pb-3">
                  <span className="font-display text-xl text-twilight">
                    {labels.features}
                    <span className="text-ink-soft"> · {project.title}</span>
                  </span>
                  {project.license && (
                    <span className="shrink-0 text-xs text-ink-soft">{project.license}</span>
                  )}
                </p>
                <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-sm leading-snug text-ink">
                  {project.features!.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.4em] size-1.5 shrink-0 rotate-45 bg-violet/70"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )}
        </div>
      )}
    </Card>
  );
}

import type { CSSProperties } from "react";
import Image from "next/image";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { Seal } from "@/components/ui/Seal";
import { WashiSheet } from "@/components/ui/WashiSheet";
import { cn } from "@/lib/cn";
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

const READINGS = ["いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];

/** How a numeral reads, shown above it as furigana: 3 → さん, 13 → じゅうさん, 21 → にじゅういち. */
function numeralReading(n: number): string {
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return (
    (tens > 1 ? READINGS[tens - 1] : "") + (tens ? "じゅう" : "") + (ones ? READINGS[ones - 1] : "")
  );
}

type ProjectsProps = {
  section: SiteContent["projects"];
  labels: UiCopy["projects"];
  opensInNewTab: string;
};

const GRID = "grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3";

/** Cards are grouped by status in this order (lower-cased); unknown statuses come last. */
const STATUS_ORDER = ["maintained", "finished", "ongoing", "on hold"];
const statusRank = (project: Project) => {
  const rank = STATUS_ORDER.indexOf(project.status?.toLowerCase() ?? "");
  return rank === -1 ? STATUS_ORDER.length : rank;
};

/**
 * Project cards on washi paper: number, date and status, name and kind, summary, stack,
 * a foldable list of highlights, and links. Cards are grouped by status (STATUS_ORDER),
 * newest first within each group, as `section.items` lists them. The first `section.shown`
 * cards show at once; the rest fold away under a "More projects" toggle.
 */
export function Projects({ section, labels, opensInNewTab }: ProjectsProps) {
  const headingId = `${section.id}-title`;
  // a stable sort, so each group keeps the content's newest-first order
  const items = section.items.toSorted((a, b) => statusRank(a) - statusRank(b));
  const first = items.slice(0, section.shown);
  const rest = items.slice(section.shown);

  const renderCard = (project: Project, i: number) => (
    <Reveal as="li" key={project.id} delay={(i % 3) * 110}>
      <ProjectCard
        project={project}
        index={i}
        number={formalNumeral(i + 1)}
        reading={numeralReading(i + 1)}
        labels={labels}
        opensInNewTab={opensInNewTab}
      />
    </Reveal>
  );

  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="on-paper skip-offscreen relative overflow-hidden bg-jasmine washi px-5 py-20 [--est-height:4650px] sm:px-6 sm:py-28 sm:[--est-height:2700px] md:[--est-height:2520px] lg:[--est-height:2000px]"
    >
      {/* the paper grain fades out at the foot, into the plain colour where dusk begins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-jasmine"
      />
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

/**
 * Ink of the status stamp, by the lower-cased status, like the coloured stamps on an omikuji
 * fortune slip. Unknown statuses get plain ink.
 */
const STAMP_TONE: Record<string, string> = {
  ongoing: "bg-jade-deep",
  maintained: "bg-violet",
  finished: "bg-seal",
  "on hold": "bg-[#46549a]",
};
const QUIET_STAMP = "bg-ink-soft";

/** Each sheet is pinned a little crooked, with its own colour of washi tape. */
const TILTS = ["-0.7deg", "0.5deg", "-0.3deg", "0.6deg", "-0.5deg", "0.35deg"];
const TAPES = [
  "bg-lavender/60",
  "bg-horizon-pink/70",
  "bg-jade-light/45",
  "bg-horizon-gold/80",
  "bg-amethyst-light/60",
];

/** A loose, hand-drawn ring, as if the number had been circled in ink. */
function InkCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M39 13C33 5 18 4 10 12C3 19 4 33 13 40C22 46 37 43 42 33C45 26 44 18 37 10"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * The status as a stamp: two kanji set vertically in white inside a thin inner frame, on a
 * coloured block, with the English word written small beneath it.
 */
function StatusStamp({ status, kanji }: { status: string; kanji?: string }) {
  const tone = STAMP_TONE[status.toLowerCase()] ?? QUIET_STAMP;
  return (
    <span className="flex shrink-0 rotate-6 flex-col items-center gap-1.5">
      {kanji && (
        <span
          aria-hidden="true"
          className={cn("rounded-md p-[3px] shadow-[0_2px_4px_rgb(43_36_24/0.25)]", tone)}
        >
          <span
            lang="ja"
            className="block rounded-[4px] border border-white/85 px-1 py-1.5 font-mincho text-lg leading-none font-bold tracking-[0.12em] text-white [writing-mode:vertical-rl]"
          >
            {kanji}
          </span>
        </span>
      )}
      <span className="text-xs text-ink-soft">{status}</span>
    </span>
  );
}

function ProjectCard({
  project,
  index,
  number,
  reading,
  labels,
  opensInNewTab,
}: {
  project: Project;
  index: number;
  number: string;
  /** The number's reading in kana, shown above it on hover or focus. */
  reading: string;
  labels: UiCopy["projects"];
  opensInNewTab: string;
}) {
  const hasFeatures = !!project.features?.length;

  return (
    <WashiSheet
      as="article"
      style={{ "--tilt": TILTS[index % TILTS.length] } as CSSProperties}
      className="group flex h-full rotate-(--tilt) flex-col p-6 pt-8 transition duration-500 ease-(--ease-soft) hover:-translate-y-1 hover:rotate-0 sm:p-7 sm:pt-9"
    >
      {/* washi tape holding the sheet up */}
      <span
        aria-hidden="true"
        className={cn(
          "washi-tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2",
          index % 2 ? "rotate-2" : "-rotate-3",
          TAPES[index % TAPES.length],
        )}
      />

      {/* the card's own notes; set aside while the highlights are written on the same sheet */}
      <div className="flex flex-col transition-opacity duration-300 group-has-[[open]]:invisible group-has-[[open]]:opacity-0">
        {/* number, circled in ink, and the status, stamped */}
        <div className="flex items-start justify-between gap-3">
          <span
            lang="ja"
            aria-hidden="true"
            className="relative grid h-12 min-w-12 place-items-center px-1.5 font-mincho text-lg font-bold text-violet"
          >
            <InkCircle className="absolute inset-0 size-full text-violet/55 transition-transform duration-700 ease-(--ease-soft) group-hover:rotate-12" />
            {number}
            <span className="furigana -top-4 text-[0.6rem] text-violet">{reading}</span>
          </span>
          {project.status && (
            <StatusStamp
              status={project.status}
              kanji={labels.stamps[project.status.toLowerCase()]}
            />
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

        {/* kind and date, name, links */}
        {(project.category || project.date) && (
          <p className="mt-4 text-xs text-ink-soft">
            {project.category && <span className="text-jade-deep">{project.category}</span>}
            {project.category && project.date && <span aria-hidden="true"> · </span>}
            {project.date}
          </p>
        )}
        <h3 className="mt-1 font-hand text-[1.65rem] leading-snug text-twilight">
          {project.title}
        </h3>
        {project.subtitle && <p className="mt-1 text-sm text-ink-soft">{project.subtitle}</p>}
        {!!project.links?.length && (
          <div className="flex flex-wrap gap-x-5">
            {project.links.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-hand text-base text-violet underline decoration-gold/60 decoration-wavy underline-offset-4 transition hover:text-twilight hover:decoration-gold"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> ({opensInNewTab})</span>
              </a>
            ))}
          </div>
        )}

        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{project.summary}</p>
        {project.role && (
          <p className="mt-3 text-sm text-ink">
            <span className="text-jade-deep">{labels.role}</span> · {project.role}
          </p>
        )}

        <ul aria-label={labels.tags} className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-dashed border-jade/45 px-2 py-0.5 text-xs text-jade-deep"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* the foot of the sheet: signed with the 花城 seal (落款), and the highlights toggle */}
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <Seal size={38} className="relative z-10 -rotate-6 opacity-90" />
        {hasFeatures && (
          // The highlights are written on this same sheet: while they are open the card's notes
          // above are set aside, so nothing is stacked on the paper and the cards beside keep
          // their height. The panel is positioned against the card (the nearest positioned
          // ancestor); the toggle stays above it so it can close it again, and the list scrolls
          // in its own box that ends above the toggle, so the two never overlap.
          <details className="group/feat">
            <summary className="relative z-10 ml-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 px-1 font-hand text-base text-violet transition select-none hover:text-twilight [&::-webkit-details-marker]:hidden">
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
            <div className="absolute inset-0 z-[5] flex animate-rise flex-col px-6 pt-8 pb-20 sm:px-7 sm:pt-9">
              <p className="flex flex-col gap-0.5 border-b border-dashed border-gold/50 pb-3">
                <span className="font-hand text-xl text-twilight">
                  {labels.features}
                  <span className="text-ink-soft"> · {project.title}</span>
                </span>
                {project.license && (
                  <span className="text-xs text-ink-soft">{project.license}</span>
                )}
              </p>
              <ul className="mt-3 grid min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:var(--color-lavender)_transparent] content-start gap-y-1.5 overflow-y-auto pr-2 text-sm leading-snug text-ink">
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
    </WashiSheet>
  );
}

import { Fragment, type CSSProperties } from "react";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { Fireflies } from "@/components/ornaments/NightLife";
import { FirstStars, Stars } from "@/components/ornaments/Stars";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WashiSheet } from "@/components/ui/WashiSheet";
import type { SiteContent } from "@/types/content";

type WorksProps = {
  section: SiteContent["works"];
  opensInNewTab: string;
};

/** Tanzaku come in the five colours of Tanabata; these are the evening's softer four. */
const PAPERS = ["#e7def6", "#f5dde4", "#d9eee6", "#f4e7c9"];

/**
 * An address with soft breaks where it reads well when it wraps: after each slash, and for a
 * bare host after its first label (dionisius. | seleniasync.com), never inside the domain.
 */
function breakable(address: string) {
  const parts = address.includes("/")
    ? address.split(/(?<=\/)/)
    : address.split(/(?<=^[^.]+\.)(?=[^.]+\.)/);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

/** A long bamboo leaf pointing along +x from the origin. */
const LEAF = "M0 0C14 -6 40 -6 62 0C40 5 14 5 0 0Z";

/** Width of the bamboo drawing; it is cut to the screen's width, from the middle out. */
const BAMBOO_W = 1600;

/** The top edge of the stalk at x: the same gentle curve as the stalk's path. */
function stalkTop(x: number) {
  const t = x / BAMBOO_W;
  return (1 - t) ** 2 * 30 + 2 * t * (1 - t) * 14 + t ** 2 * 34;
}

/** A tuft of leaves at x: a full spray near the ends, a small pair along the stalk. */
function tuft(
  x: number,
  kind: "left" | "right" | "small",
): Array<[number, number, number, number]> {
  const y = stalkTop(x);
  if (kind === "left")
    return [
      [x, y + 6, 160, 1],
      [x - 4, y + 8, 196, 0.85],
      [x + 6, y + 4, 138, 0.75],
    ];
  if (kind === "right")
    return [
      [x, y + 6, 24, -1],
      [x + 4, y + 8, -14, -0.85],
      [x - 6, y + 4, 48, -0.7],
    ];
  return [
    [x - 3, y + 2, -28, 0.7],
    [x + 3, y + 2, -150, 0.6],
  ];
}

/**
 * The bamboo branch the tanzaku hang from, across the whole width of the screen: a curving
 * stalk with nodes and tufts of leaves. Drawn long and cut to the screen from the middle, so
 * a phone sees the middle tuft and a wide screen sees the sprays near both ends.
 */
function TanzakuBranch({ className }: { className?: string }) {
  const leaves = [
    ...tuft(150, "left"),
    ...tuft(480, "small"),
    ...tuft(800, "small"),
    ...tuft(1120, "small"),
    ...tuft(1450, "right"),
  ];
  const nodes = [130, 260, 390, 540, 660, 940, 1060, 1210, 1340, 1470];
  return (
    <svg
      viewBox={`0 0 ${BAMBOO_W} 70`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M0 30Q800 14 1600 34L1600 43Q800 24 0 39Z" fill="var(--color-jade)" />
      <path
        d="M0 32Q800 16 1600 36"
        fill="none"
        stroke="var(--color-jade-light)"
        strokeWidth={1.5}
        strokeOpacity={0.8}
      />
      <g stroke="#24564b" strokeWidth={2.4} strokeLinecap="round">
        {nodes.map((x) => (
          <path key={x} d={`M${x} ${(stalkTop(x) - 1).toFixed(1)}v10`} />
        ))}
      </g>
      {leaves.map(([x, y, r, s], i) => (
        <path
          key={i}
          d={LEAF}
          transform={`translate(${x} ${y}) rotate(${r}) scale(${Math.abs(s)})`}
          fill={i % 2 ? "var(--color-jade)" : "var(--color-jade-light)"}
        />
      ))}
    </svg>
  );
}

/**
 * The sky has turned to evening: the links hang as tanzaku, the paper wishes of Tanabata,
 * on strings from a bamboo branch, swaying a little in the night air.
 */
export function Works({ section, opensInNewTab }: WorksProps) {
  const headingId = `${section.id}-title`;
  return (
    <section id={section.id} aria-labelledby={headingId} className="relative isolate">
      {/* dusk deepening from paper into evening */}
      <div aria-hidden="true" className="dusk-fall relative h-80 sm:h-[30rem]">
        <FirstStars />
      </div>
      {/* and on into night, meeting the footer's colour at the bottom */}
      <div className="skip-offscreen relative overflow-hidden bg-linear-to-b from-dusk via-twilight to-night px-5 pt-16 pb-24 [--est-height:650px] sm:px-6 sm:pb-32 sm:[--est-height:710px]">
        <Stars className="opacity-60" />
        <Fireflies time="dusk" className="opacity-60" />
        <SectionHeading
          id={headingId}
          kanji={section.kanji}
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          tone="dusk"
        />
        <ul className="relative mx-auto mt-16 flex max-w-2xl flex-wrap items-start justify-center gap-x-4 gap-y-14 sm:gap-x-16">
          <TanzakuBranch className="pointer-events-none absolute -top-6 left-1/2 h-[70px] w-screen -translate-x-1/2" />
          {section.links.map((link, i) => (
            <Reveal as="li" key={link.href} delay={i * 120}>
              <div
                className="sway relative pt-12"
                style={{ "--sway-delay": `${-i * 2.3}s` } as CSSProperties}
              >
                {/* the (red) string tied to the branch */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-1/2 h-10 w-[1.5px] -translate-x-1/2 bg-thread"
                />
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tanzaku group block rounded-sm focus-visible:outline-offset-4"
                >
                  <WashiSheet
                    style={{ "--sheet": PAPERS[i % PAPERS.length] } as CSSProperties}
                    className="flex min-h-[21rem] w-[9.25rem] flex-col items-center px-2.5 pt-4 pb-5 text-center transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-1.5 sm:min-h-[25rem] sm:w-52 sm:px-5"
                  >
                    {/* the hole the string passes through */}
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full bg-twilight/70 ring-1 ring-gold/60"
                    />
                    {link.kanji && (
                      <span
                        lang="ja"
                        aria-hidden="true"
                        className="relative mt-5 font-mincho text-5xl leading-none font-bold text-twilight sm:text-6xl"
                      >
                        {link.kanji}
                        {link.kanjiReading && (
                          <span className="furigana -top-4 text-xs font-medium tracking-[0.2em] text-violet">
                            {link.kanjiReading}
                          </span>
                        )}
                      </span>
                    )}
                    <span className="mt-6 font-hand text-xl whitespace-nowrap text-twilight sm:text-2xl">
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block text-base text-violet transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </span>
                    {link.description && (
                      <span className="mt-3 text-sm leading-relaxed text-ink-soft">
                        {link.description}
                      </span>
                    )}
                    <span className="mt-auto flex flex-col items-center gap-1.5 pt-5 text-[0.68rem] text-ink-soft sm:text-xs">
                      <JasmineKamon size={16} className="shrink-0 text-violet" />
                      <span>{breakable(link.href.replace(/^https?:\/\//, ""))}</span>
                    </span>
                    <span className="sr-only"> ({opensInNewTab})</span>
                  </WashiSheet>
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
        {/* during Tanabata only (html[data-season], see lib/season): the night the stars meet */}
        <p
          data-season-note="tanabata"
          className="season-note mx-auto mt-14 max-w-xs text-center text-horizon-gold"
        >
          <span lang="ja" className="block font-mincho text-2xl tracking-[0.3em]">
            {section.tanabata.ja}
          </span>
          <span className="mt-2 block font-hand text-lg text-lavender">{section.tanabata.en}</span>
        </p>
      </div>
    </section>
  );
}

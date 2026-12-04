import { Fragment, type CSSProperties } from "react";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { Stars } from "@/components/ornaments/Stars";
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

/** An address with soft breaks after each dot and slash, so it wraps between its parts. */
function breakable(address: string) {
  return address.split(/(?<=[./])/).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

/** A long bamboo leaf pointing along +x from the origin. */
const LEAF = "M0 0C14 -6 40 -6 62 0C40 5 14 5 0 0Z";

/** The bamboo branch the tanzaku hang from: a curving stalk with nodes and tufts of leaves. */
function Bamboo({ className }: { className?: string }) {
  const leaves: Array<[number, number, number, number]> = [
    [34, 36, 160, 1],
    [30, 38, 196, 0.85],
    [40, 34, 138, 0.75],
    [604, 38, 24, -1],
    [608, 40, -14, -0.85],
    [598, 36, 48, -0.7],
    [318, 26, -28, 0.7],
    [324, 26, -150, 0.6],
  ];
  return (
    <svg viewBox="0 0 640 70" aria-hidden="true" focusable="false" className={className}>
      <path d="M0 30Q320 16 640 34L640 43Q320 26 0 39Z" fill="var(--color-jade)" />
      <path
        d="M0 32Q320 18 640 36"
        fill="none"
        stroke="var(--color-jade-light)"
        strokeWidth={1.5}
        strokeOpacity={0.8}
      />
      <g stroke="#24564b" strokeWidth={2.4} strokeLinecap="round">
        {[
          [120, 25],
          [250, 22],
          [390, 23],
          [520, 27],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y}v10`} />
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
      <div aria-hidden="true" className="dusk-fall h-80 sm:h-[30rem]" />
      {/* and on into night, meeting the footer's colour at the bottom */}
      <div className="relative overflow-hidden bg-linear-to-b from-dusk via-twilight to-night px-5 pt-16 pb-24 sm:px-6 sm:pb-32">
        <Stars className="opacity-60" />
        <SectionHeading
          id={headingId}
          kanji={section.kanji}
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          tone="dusk"
        />
        <ul className="relative mx-auto mt-16 flex max-w-2xl flex-wrap items-start justify-center gap-x-4 gap-y-14 sm:gap-x-16">
          <Bamboo className="pointer-events-none absolute -top-6 left-1/2 w-[min(40rem,112%)] -translate-x-1/2" />
          {section.links.map((link, i) => (
            <Reveal as="li" key={link.href} delay={i * 120}>
              <div
                className="sway relative pt-12"
                style={{ "--sway-delay": `${-i * 2.3}s` } as CSSProperties}
              >
                {/* the string tied to the branch */}
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-1/2 h-10 w-px -translate-x-1/2 bg-horizon-gold/75"
                />
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-sm focus-visible:outline-offset-4"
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
                        className="mt-5 font-mincho text-5xl leading-none font-bold text-twilight sm:text-6xl"
                      >
                        {link.kanji}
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
      </div>
    </section>
  );
}

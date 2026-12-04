import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { Stars } from "@/components/ornaments/Stars";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteContent } from "@/types/content";

type WorksProps = {
  section: SiteContent["works"];
  opensInNewTab: string;
};

/** The sky has turned to evening: two lantern-lit cards pointing to GitHub and the portfolio. */
export function Works({ section, opensInNewTab }: WorksProps) {
  const headingId = `${section.id}-title`;
  return (
    <section id={section.id} aria-labelledby={headingId} className="relative isolate">
      {/* dusk deepening from paper into evening */}
      <div
        aria-hidden="true"
        className="h-28 bg-linear-to-b from-jasmine via-lavender to-dusk sm:h-40"
      />
      <div className="relative overflow-hidden bg-linear-to-b from-dusk via-twilight to-twilight px-5 pt-16 pb-24 sm:px-6 sm:pb-32">
        <Stars className="opacity-60" />
        <SectionHeading
          id={headingId}
          kanji={section.kanji}
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          tone="dusk"
        />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
          {section.links.map((link, i) => (
            <Reveal as="li" key={link.href} delay={i * 120}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-card border border-gold/40 bg-twilight/60 p-7 text-jasmine shadow-[0_20px_50px_-24px_rgb(28_23_51/0.9)] transition duration-500 ease-(--ease-soft) hover:-translate-y-1 hover:border-gold hover:bg-twilight/70"
              >
                {/* lantern glow that warms on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(246_217_168/0.35),transparent)] opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                />
                {link.kanji && (
                  <span
                    lang="ja"
                    aria-hidden="true"
                    className="font-mincho text-5xl leading-none font-bold text-horizon-gold"
                  >
                    {link.kanji}
                  </span>
                )}
                <span className="mt-6 flex items-center gap-3 font-display text-3xl">
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="text-xl text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>
                </span>
                {link.description && (
                  <span className="mt-2 leading-relaxed text-lavender">{link.description}</span>
                )}
                <span className="mt-6 flex items-center gap-2 text-sm text-jasmine/70">
                  <JasmineKamon size={16} className="shrink-0 text-gold" />
                  {link.href.replace(/^https?:\/\//, "")}
                </span>
                <span className="sr-only"> ({opensInNewTab})</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

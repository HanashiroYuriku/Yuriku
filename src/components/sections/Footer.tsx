import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Moon } from "@/components/ornaments/Moon";
import { Petals } from "@/components/ornaments/Petals";
import { TalkingSeal } from "@/components/ui/TalkingSeal";
import type { SiteContent, Talkative } from "@/types/content";

type FooterProps = {
  footer: SiteContent["footer"];
  name: SiteContent["name"];
  opensInNewTab: string;
  /** The seal answers when pressed. */
  seal: Talkative;
};

/** Night has fallen: a crescent moon, the seal, a farewell, and the way out. */
export function Footer({ footer, name, opensInNewTab, seal }: FooterProps) {
  return (
    <footer className="relative isolate overflow-hidden bg-night px-5 pt-16 pb-10 text-jasmine sm:px-6">
      <Petals count={6} className="opacity-40" />
      {/* the page opens under a full moon and closes under a young crescent */}
      <Moon
        phase={0.13}
        cloud={false}
        className="absolute top-8 right-[7%] w-10 sm:top-10 sm:right-[10%] sm:w-14"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex items-center gap-2 sm:gap-4">
          <JasmineVine
            width={150}
            flip
            leafColor="var(--color-jade-light)"
            leafShade="var(--color-jade)"
            stemColor="var(--color-jade-light)"
            className="hidden w-[150px] -rotate-6 opacity-80 min-[420px]:block"
          />
          <JasmineKamon size={64} detailed className="text-gold" />
          <TalkingSeal
            {...seal}
            size={60}
            className="rotate-2"
            cardClassName="absolute top-full right-0 mt-3 max-w-[15rem]"
            tail="top-right"
          />
          <JasmineVine
            width={150}
            leafColor="var(--color-jade-light)"
            leafShade="var(--color-jade)"
            stemColor="var(--color-jade-light)"
            className="hidden w-[150px] rotate-6 opacity-80 min-[420px]:block"
          />
        </div>
        <p
          lang="ja"
          className="mt-8 font-mincho text-3xl tracking-[0.3em] text-jasmine sm:text-4xl"
        >
          {footer.farewell}
        </p>
        <p className="mt-3 font-display text-xl text-lavender italic">
          {footer.farewellTranslation}
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {footer.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full px-5 text-sm tracking-wide text-jasmine/85 ring-1 ring-gold/40 transition hover:text-jasmine hover:ring-gold"
              >
                {link.label}
                <span className="sr-only"> ({opensInNewTab})</span>
              </a>
            </li>
          ))}
        </ul>
        <div
          aria-hidden="true"
          className="mt-12 h-px w-full max-w-xs bg-linear-to-r from-transparent via-gold/50 to-transparent"
        />
        <p className="mt-6 text-xs leading-relaxed text-lavender/90">
          <span lang="ja" className="font-mincho">
            {name.kanji}
          </span>{" "}
          · © {footer.copyright}
        </p>
      </div>
    </footer>
  );
}

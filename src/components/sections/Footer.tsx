import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { Petals } from "@/components/ornaments/Petals";
import { Seal } from "@/components/ui/Seal";
import type { SiteContent } from "@/types/content";

type FooterProps = {
  footer: SiteContent["footer"];
  name: SiteContent["name"];
  opensInNewTab: string;
};

/** Night has fallen: the seal, a farewell, and the way out. */
export function Footer({ footer, name, opensInNewTab }: FooterProps) {
  return (
    <footer className="relative isolate overflow-hidden bg-night px-5 pt-16 pb-10 text-jasmine sm:px-6">
      <Petals count={6} className="opacity-40" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="flex items-center gap-4">
          <JasmineKamon size={40} className="text-gold" />
          <Seal size={60} className="rotate-2" />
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

import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import type { NavItem, UiCopy } from "@/types/content";

type SiteHeaderProps = {
  name: string;
  nameKanji: string;
  nav: NavItem[];
  ui: Pick<UiCopy, "skipToContent" | "navLabel">;
};

/** Slim fixed header: crest and name on the left, in-page anchors on the right. */
export function SiteHeader({ name, nameKanji, nav, ui }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/25 bg-[#4a3f7a]/80 shadow-[0_8px_24px_-18px_rgb(28_23_51/0.6)] backdrop-blur-md">
      <a
        href="#main"
        className="sr-only rounded-full bg-jasmine px-4 py-2 text-sm text-twilight focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
      >
        {ui.skipToContent}
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <a href="#top" className="group flex min-h-11 items-center gap-2.5 text-jasmine">
          <JasmineKamon
            size={38}
            detailed
            className="text-gold transition-transform duration-700 ease-(--ease-soft) group-hover:rotate-[60deg]"
          />
          <span className="sr-only sm:not-sr-only sm:flex sm:flex-col sm:leading-none">
            <span className="font-display text-lg tracking-wide">{name}</span>
            <span
              lang="ja"
              className="mt-0.5 font-mincho text-[0.65rem] tracking-[0.3em] text-[#d8ccf4]"
            >
              {nameKanji}
            </span>
          </span>
        </a>
        <nav aria-label={ui.navLabel}>
          <ul className="flex items-center gap-0.5 sm:gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group flex min-h-11 min-w-11 flex-col items-center justify-center rounded-lg px-2 text-jasmine/85 transition-colors hover:text-jasmine sm:px-3"
                >
                  <span
                    aria-hidden="true"
                    className="font-mincho text-[0.65rem] leading-none text-gold transition-transform group-hover:-translate-y-0.5"
                  >
                    {item.kanji}
                  </span>
                  <span className="mt-1 text-xs tracking-wide sm:text-sm">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

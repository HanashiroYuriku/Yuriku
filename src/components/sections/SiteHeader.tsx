import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { NavList } from "@/components/ui/NavList";
import type { NavItem, UiCopy } from "@/types/content";

type SiteHeaderProps = {
  name: string;
  nameKanji: string;
  nav: NavItem[];
  ui: Pick<UiCopy, "skipToContent" | "navLabel">;
};

/**
 * Slim fixed header: crest and name on the left, in-page anchors on the right. It is frosted
 * crystal: a strong blur that also deepens the colours behind it, a lit top edge, a soft
 * diagonal sheen, and a pastel prism line along the bottom. The tint stays dense enough that
 * its light text keeps AA contrast even over the pale paper sections.
 */
export function SiteHeader({ name, nameKanji, nav, ui }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 isolate z-40 bg-dusk/82 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_8px_24px_-18px_rgb(28_23_51/0.6)] backdrop-blur-xl backdrop-saturate-150">
      {/* the sheen, like light passing through cut glass */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgb(255_255_255/0.08)_0%,transparent_32%,transparent_58%,rgb(201_184_240/0.1)_78%,transparent_100%)]"
      />
      {/* the prism line along the bottom edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-lavender/30 via-horizon-pink/70 to-jade-light/40"
      />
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
          <NavList nav={nav} />
        </nav>
      </div>
    </header>
  );
}

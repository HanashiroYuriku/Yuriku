import type { CSSProperties } from "react";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Moon } from "@/components/ornaments/Moon";
import { Fireflies, ShootingStars } from "@/components/ornaments/NightLife";
import { Petals } from "@/components/ornaments/Petals";
import { Stars } from "@/components/ornaments/Stars";
import { PeekingLantern } from "@/components/ui/PeekingLantern";
import { SocialIcon } from "@/components/ui/SocialIcon";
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
    <footer className="skip-offscreen relative isolate overflow-hidden bg-linear-to-b from-night via-night to-[#120e24] px-5 pt-16 pb-10 text-jasmine [--est-height:410px] sm:px-6">
      <Stars className="opacity-70" />
      <ShootingStars />
      <Fireflies />
      <Petals count={6} className="opacity-40" />
      {/* the page opens under a full moon and closes under a young crescent, veiled by a cloud */}
      <Moon
        phase={0.13}
        wish={footer.wish}
        className="absolute top-8 right-[7%] z-10 w-10 sm:top-10 sm:right-[10%] sm:w-14"
      />
      {/* night mist drifting low over the ground, in two slow layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3"
      >
        <div className="night-fog absolute -inset-x-1/4 bottom-0 h-full bg-[radial-gradient(ellipse_45%_55%_at_25%_100%,rgb(185_166_224/0.22),transparent_70%),radial-gradient(ellipse_40%_45%_at_75%_100%,rgb(185_166_224/0.17),transparent_70%)]" />
        <div className="night-fog night-fog--slow absolute -inset-x-1/4 bottom-0 h-3/4 bg-[radial-gradient(ellipse_35%_50%_at_55%_100%,rgb(233_184_200/0.09),transparent_70%),radial-gradient(ellipse_30%_40%_at_5%_100%,rgb(185_166_224/0.1),transparent_70%)]" />
      </div>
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
        {/* at the turn of the year only (html[data-season], see lib/season) */}
        {(["nenmatsu", "shogatsu"] as const).map((season) => (
          <p key={season} data-season-note={season} className="season-note mt-5 text-horizon-gold">
            <span lang="ja" className="font-mincho text-lg tracking-[0.25em]">
              {footer.seasons[season].ja}
            </span>
            <span className="ml-3 font-hand text-lg text-lavender">
              {footer.seasons[season].en}
            </span>
          </p>
        ))}
        {/* the way out, as paper lanterns (提灯) hung on short strings */}
        <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {footer.links.map((link, i) => {
            // profiles open in a new tab; the mail lantern opens the visitor's mail app. A
            // lantern with a `peek` has Yuriku look out above it (PeekingLantern)
            const external = link.href.startsWith("http");
            const last = footer.links.length - 1;
            const linkClass =
              "group flex flex-col items-center rounded-lg focus-visible:outline-offset-4";
            const lantern = (
              <>
                <span aria-hidden="true" className="h-3 w-[1.5px] bg-thread" />
                <span
                  aria-hidden="true"
                  className="h-1.5 w-9 rounded-t-sm bg-[#2a2140] ring-1 ring-gold/50"
                />
                <span className="lantern-body flex min-h-14 min-w-20 items-center justify-center rounded-[42%/38%] px-5 py-2 text-[#4a2a1c]">
                  <SocialIcon name={link.icon} size={26} />
                  <span className="sr-only">
                    {external ? `${link.label} (${opensInNewTab})` : link.label}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-9 rounded-b-sm bg-[#2a2140] ring-1 ring-gold/50"
                />
                <span aria-hidden="true" className="h-3 w-0.5 rounded-b-full bg-thread" />
              </>
            );
            return (
              <li
                key={link.href}
                className="sway"
                style={{ "--sway-delay": `${-i * 2.6}s` } as CSSProperties}
              >
                {link.peek ? (
                  <PeekingLantern
                    href={link.href}
                    label={link.label}
                    external={external}
                    peek={link.peek}
                    align={i === 0 ? "start" : i === last ? "end" : "center"}
                    className={linkClass}
                  >
                    {lantern}
                  </PeekingLantern>
                ) : (
                  <a
                    href={link.href}
                    title={link.label}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className={linkClass}
                  >
                    {lantern}
                  </a>
                )}
              </li>
            );
          })}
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

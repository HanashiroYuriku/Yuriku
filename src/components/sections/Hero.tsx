import Image from "next/image";
import { JasmineVine } from "@/components/ornaments/JasmineVine";
import { Moon } from "@/components/ornaments/Moon";
import { MoonFavicon } from "@/components/ornaments/MoonFavicon";
import { Himekuri } from "@/components/ui/Himekuri";
import { CrestTile } from "@/components/ornaments/CrestTile";
import { Petals } from "@/components/ornaments/Petals";
import { Skyline } from "@/components/ornaments/Skyline";
import { WindowFrame, WindowSill, WindowView } from "@/components/ornaments/WindowView";
import { Stars } from "@/components/ornaments/Stars";
import { Button } from "@/components/ui/Button";
import { SayHello } from "@/components/ui/SayHello";
import type { SiteContent } from "@/types/content";

type HeroProps = {
  name: SiteContent["name"];
  hero: SiteContent["hero"];
};

/**
 * The dusk sky with the distant white castle, drifting jasmine, and Yuriku framed in an arched
 * castle window. The window's paper background lets the illustrations' white ground blend in.
 */
export function Hero({ name, hero }: HeroProps) {
  const { illustration, moon, hello } = hero;
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      // its many animations pause once it is scrolled out of view (PauseOffscreen)
      data-pause-offscreen=""
      className="relative isolate overflow-hidden pt-24 sky-dusk sm:pt-28"
    >
      <Stars className="h-[55%]" />
      <Petals className="z-20" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 pb-[clamp(5rem,14vw,10rem)] sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:min-h-[calc(100svh-7rem)]">
        {/* ── text ─────────────────────────────────────────────── */}
        <div className="text-center md:text-left">
          <p className="flex animate-rise flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.25em] text-horizon-gold uppercase sm:text-sm md:justify-start">
            <span lang="ja" className="font-mincho tracking-[0.3em]">
              {hero.eyebrow.ja}
            </span>
            <span aria-hidden="true" className="hidden text-gold sm:inline">
              ◆
            </span>
            <span>{hero.eyebrow.en}</span>
          </p>
          <h1 id="hero-title" className="mt-5 animate-rise [animation-delay:120ms]">
            <span
              lang="ja"
              className="block font-mincho text-[2.6rem] leading-none font-bold tracking-[0.18em] text-jasmine drop-shadow-[0_2px_18px_rgb(43_35_80/0.45)] sm:text-6xl md:text-[min(3.75rem,7vw)] lg:text-7xl"
            >
              {name.kanji}
            </span>
            <span className="mt-4 block font-display text-4xl font-medium tracking-wide text-jasmine italic sm:text-5xl lg:text-6xl">
              {name.romaji}
            </span>
          </h1>
          <p
            lang="ja"
            className="mt-3 animate-rise font-mincho text-sm tracking-[0.4em] text-lavender [animation-delay:220ms]"
          >
            {name.kana}
          </p>
          <p className="mx-auto mt-6 max-w-md animate-rise text-base leading-relaxed text-jasmine/90 [animation-delay:320ms] sm:text-lg md:mx-0">
            {hero.tagline}
          </p>
          <div className="mt-8 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:420ms] md:justify-start">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <MoonFavicon />
        </div>

        {/* ── arched castle window ─────────────────────────────── */}
        <div className="relative mx-auto w-[min(80vw,22rem)] animate-rise [animation-delay:200ms] lg:w-[25rem]">
          {/* the moon rising beside the window */}
          <Moon
            className="absolute -top-[1%] -left-[12%] w-[22%] md:top-[6%] md:-left-[28%] md:w-[25%] md:max-lg:-top-[2%] md:max-lg:w-[20%] lg:max-xl:top-0"
            say={moon}
            fullMoonNote={moon.fullMoon}
            harvestMoonNote={moon.harvestMoon}
          />
          {/* and today's page, hanging in the window's other upper corner (日めくり) */}
          <Himekuri
            calendar={hero.calendar}
            className="absolute -top-[10%] -right-[8%] z-10 w-[4.5rem] md:top-[14%] md:-right-[6%] md:w-20 xl:-right-[24%]"
          />
          <div className="motion-safe:animate-float">
            <figure className="hero-figure relative aspect-[3/4.35]">
              {/* outer gold trim */}
              <div
                className="absolute -inset-2.5 rounded-(--radius-arch) border border-gold/70"
                aria-hidden="true"
              />
              {/* the window itself: the view out over hills and the castle, clipped to the
                  arch, with a soft light behind her */}
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden rounded-(--radius-arch) shadow-[0_30px_60px_-20px_rgb(28_23_51/0.6)]"
              >
                <WindowView className="absolute inset-0 size-full" />
                <div className="absolute inset-x-[10%] top-[18%] h-[60%] rounded-full bg-[radial-gradient(closest-side,rgb(246_217_168/0.3),transparent)]" />
              </div>
              {/* its frame: a cane of bamboo bent along the arch */}
              <WindowFrame className="pointer-events-none absolute inset-0 size-full" />
              {/* Yuriku steps out of the window: the cut-out rises above the arch.
                  No blur placeholder: Next's blur SVG forces alpha to opaque, so a
                  transparent cut-out would flash as a pale box until it loads. */}
              <Image
                src={illustration.src}
                alt={illustration.alt}
                preload
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 370px, 84vw"
                className="hero-cutout pointer-events-none absolute bottom-0 left-1/2 h-[109%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_12px_22px_rgb(28_23_51/0.35)]"
              />
              {/* and the sill in front of her, so she stands behind the window */}
              <WindowSill className="pointer-events-none absolute inset-0 size-full" />
              <figcaption className="sr-only">{illustration.caption}</figcaption>
              {/* press Yuriku and she says hello (and hops) */}
              <SayHello
                label={hello.label}
                speech={hello.speech}
                greeting={hero.greeting}
                className="absolute inset-x-[16%] -top-[9%] bottom-0 rounded-t-full"
                cardClassName="absolute top-[21%] left-[22%] max-w-[13rem] md:top-auto md:bottom-[91%] md:left-[30%] md:max-w-[17rem] lg:left-[66%]"
              />
            </figure>
            {/* the Hanashiro crest set into the window sill, gold on a night-blue tile */}
            <CrestTile size={40} className="absolute -bottom-[1.55rem] left-1/2 -translate-x-1/2" />
            {/* jasmine climbing the left jamb, and a sprig reaching out from the sill */}
            <JasmineVine
              width="82%"
              className="pointer-events-none absolute -bottom-3 -left-[7%] origin-bottom-left -rotate-[66deg] drop-shadow-[0_4px_8px_rgb(28_23_51/0.35)]"
            />
            <JasmineVine
              width="56%"
              className="pointer-events-none absolute -right-[46%] -bottom-5 hidden origin-bottom-left -rotate-[14deg] drop-shadow-[0_4px_8px_rgb(28_23_51/0.35)] md:block"
            />
          </div>
        </div>
      </div>

      <Skyline className="absolute inset-x-0 bottom-0 z-0 h-[clamp(120px,20vw,280px)] w-full" />
      {/* evening mist settling over the foot of the castle, into the paper below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[clamp(40px,6vw,90px)] bg-linear-to-b from-transparent via-jasmine/70 to-jasmine"
      />
    </section>
  );
}

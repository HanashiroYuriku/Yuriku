import type { Metadata } from "next";
import Link from "next/link";
import { JasmineKamon } from "@/components/ornaments/JasmineKamon";
import { Moon } from "@/components/ornaments/Moon";
import { Petals } from "@/components/ornaments/Petals";
import { Skyline } from "@/components/ornaments/Skyline";
import { Stars } from "@/components/ornaments/Stars";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.notFound.eyebrow.en} · ${site.name.romaji}`,
};

/** 404: a path that has not bloomed yet, under a thin crescent over the castle. */
export default function NotFound() {
  const copy = site.notFound;
  return (
    <main className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pt-16 pb-[clamp(9rem,22vw,16rem)] text-center sky-dusk">
      <Stars className="h-[60%]" />
      <Petals count={7} className="z-10" />
      <Moon phase={0.1} className="absolute top-[9%] right-[12%] w-14 sm:right-[18%] sm:w-20" />

      <div className="relative z-10 flex max-w-xl animate-rise flex-col items-center">
        <JasmineKamon size={56} detailed className="text-gold" />
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.25em] text-horizon-gold uppercase sm:text-sm">
          <span lang="ja" className="font-mincho tracking-[0.3em]">
            {copy.eyebrow.ja}
          </span>
          <span aria-hidden="true" className="text-gold">
            ◆
          </span>
          <span>{copy.eyebrow.en}</span>
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight font-medium text-balance text-jasmine italic sm:text-5xl">
          {copy.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-pretty text-jasmine/90 sm:text-lg">
          {copy.body}
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-jasmine px-6 py-2.5 text-sm font-medium tracking-wide text-twilight shadow-glow transition duration-300 ease-(--ease-soft) hover:-translate-y-0.5 hover:bg-white"
        >
          <span aria-hidden="true">←</span>
          {copy.cta}
        </Link>
      </div>

      <Skyline className="absolute inset-x-0 bottom-0 z-0 h-[clamp(120px,20vw,280px)] w-full" />
    </main>
  );
}

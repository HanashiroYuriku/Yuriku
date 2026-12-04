"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types/content";

/** One colour of washi tape per link, like the tape on the project cards. */
const TAPES = ["bg-lavender/80", "bg-horizon-pink/80", "bg-jade-light/70", "bg-horizon-gold/85"];

/**
 * The header's in-page links. A strip of washi tape appears under a link on hover or focus,
 * and stays under the section now in view (`aria-current`), watched with an
 * IntersectionObserver on a thin band across the middle of the screen.
 */
export function NavList({ nav }: { nav: NavItem[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
          else setCurrent((c) => (c === `#${entry.target.id}` ? null : c));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [nav]);

  return (
    <ul className="flex items-center gap-0.5 sm:gap-2">
      {nav.map((item, i) => (
        <li key={item.href}>
          <a
            href={item.href}
            aria-current={current === item.href ? "location" : undefined}
            className="group relative flex min-h-11 min-w-11 flex-col items-center justify-center rounded-lg px-2 text-jasmine/85 transition-colors hover:text-jasmine aria-[current]:text-jasmine sm:px-3"
          >
            <span
              aria-hidden="true"
              className="font-mincho text-[0.65rem] leading-none text-gold transition-transform group-hover:-translate-y-0.5"
            >
              {item.kanji}
            </span>
            <span className="relative z-10 mt-1 text-xs tracking-wide sm:text-sm">
              {item.label}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "nav-tape washi-tape absolute bottom-1.5 left-1/2 h-2 w-[78%] -translate-x-1/2 -rotate-2",
                TAPES[i % TAPES.length],
              )}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

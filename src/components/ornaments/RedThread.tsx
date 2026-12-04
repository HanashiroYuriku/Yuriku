"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/cn";
import { speak } from "@/lib/speech";
import type { Talkative } from "@/types/content";

/*
 * The red string of fate (運命の赤い糸). It is tied in a knot under the crest on the window
 * sill and runs down the edge of the whole page, ending in a bow beside the lanterns in the
 * footer: the way to reach her. It is drawn in two pieces:
 *
 * - `ThreadStart`, inside the floating window, so it rises and falls with it: the knot and a
 *   short tail hanging straight down.
 * - `RedThread`, one SVG over the page, from just below the knot down to the bow. Where the
 *   two meet both hang straight down and the page's string lies on top, so the window's
 *   gentle float only slides the tail along under it and no gap shows.
 *
 * It is a twisted cord: a darker edge, a red core, and short light strands along it.
 */

/** Where the knot sits: just under the crest tile's lowest point (the tile hangs 1.55rem
 *  below the window). */
const KNOT_TOP = "calc(100% + 1.55rem + 4px)";
const TUG_MS = 1600;

/** The cord's three layers, shared by both pieces. */
const EDGE = "#a8324a";
const CORE = "var(--color-thread)";
const STRAND = "#f4a8b4";

/** The knot under the crest (a button: tug it) and the start of the string. */
export function ThreadStart({ tug }: { tug: Talkative }) {
  const pull = () => {
    const html = document.documentElement;
    if (html.dataset.tug !== undefined) return;
    speak(tug.speech);
    html.dataset.tug = "";
    window.setTimeout(() => delete html.dataset.tug, TUG_MS);
  };
  return (
    // a point at the knot; everything is placed around it
    <div className="absolute left-1/2 z-10 size-0" style={{ top: KNOT_TOP }}>
      {/* the tail: hangs from the knot into the page's string */}
      <svg
        aria-hidden="true"
        viewBox="0 0 6 30"
        className="pointer-events-none absolute top-0 -left-[3px] h-[30px] w-1.5 overflow-visible"
      >
        <path d="M3 0 V30" stroke={EDGE} strokeWidth="3.2" />
        <path d="M3 0 V30" stroke={CORE} strokeWidth="2" />
        <path d="M3 0 V30" stroke={STRAND} strokeWidth="1" strokeDasharray="2.4 3" />
      </svg>
      <button
        type="button"
        aria-label={tug.label}
        title={tug.label}
        onClick={pull}
        className="group/knot absolute top-0 left-0 grid size-9 -translate-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {/* the knot: a loop with two short ends */}
        <svg
          aria-hidden="true"
          viewBox="-8 -8 16 16"
          className="thread-knot size-4 overflow-visible transition-transform duration-300 group-hover/knot:scale-125"
        >
          <path
            d="M-5 -1 C-3 -6 3 -6 5 -1 C3 3 -3 3 -5 -1 Z"
            fill="none"
            stroke={EDGE}
            strokeWidth="2.6"
          />
          <path
            d="M-5 -1 C-3 -6 3 -6 5 -1 C3 3 -3 3 -5 -1 Z"
            fill="none"
            stroke={CORE}
            strokeWidth="1.5"
          />
          <path
            d="M-2 2 C-4 4 -6 6 -7 8 M2 2 C3 4 5 6 6 8"
            fill="none"
            stroke={CORE}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}

/** Where the page's string begins: under the knot, in the window's still (not floating) frame. */
export function ThreadDrop() {
  return (
    <span
      aria-hidden="true"
      data-thread-from=""
      className="pointer-events-none absolute left-1/2 size-0"
      style={{ top: KNOT_TOP }}
    />
  );
}

/** Where the string ends in a bow: put it beside the lanterns. */
export function ThreadEnd({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-thread-to=""
      className={cn("pointer-events-none absolute size-0", className)}
    />
  );
}

type Point = [number, number];

/** A smooth curve through the points (Catmull–Rom, as cubic Béziers). */
function smooth(points: Point[], before: Point) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? before;
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** How far in from the page's left edge the string runs: in the margin beside the content. */
function gutter(width: number) {
  return Math.min(104, Math.max(10, (width - 1152) / 4));
}

/** How far down the screen the string has been drawn to, as the visitor scrolls. */
const DRAWN_TO = 0.85;

/**
 * The string down the page: one SVG laid over everything, below the header. Its course is
 * measured from the page (the knot, the foot of the hero, the bow by the lanterns) and
 * measured again whenever the page changes size. It is revealed from the top as the visitor
 * scrolls, always a little ahead of the bottom of the screen; under reduced motion it is
 * simply all there.
 */
export function RedThread() {
  const clipId = `thread-${useId().replace(/:/g, "")}`;
  const svg = useRef<SVGSVGElement>(null);
  const shown = useRef<SVGRectElement>(null);
  const bow = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = svg.current;
    const reveal = shown.current;
    const knot = bow.current;
    if (!root || !reveal || !knot) return;
    const paths = [...root.querySelectorAll<SVGPathElement>("path[data-course]")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let bottom = 0; // the lowest point of the string
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (!bottom) return;
      const atFoot =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const to =
        still.matches || atFoot
          ? bottom + 40
          : Math.min(bottom + 40, window.scrollY + window.innerHeight * DRAWN_TO);
      reveal.setAttribute("height", String(Math.max(0, to)));
      knot.toggleAttribute("data-tied", to >= bottom);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const measure = () => {
      const from = document.querySelector("[data-thread-from]");
      const to = document.querySelector("[data-thread-to]");
      const hero = document.getElementById("top");
      if (!from || !to || !hero) return;
      const sy = window.scrollY;
      const width = document.documentElement.clientWidth;
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const fx = a.left;
      const fy = a.top + sy;
      const tx = b.left;
      const ty = b.top + sy;
      const heroBottom = hero.getBoundingClientRect().bottom + sy;
      const x = gutter(width);
      const sway = Math.min(16, Math.max(4, x * 0.45));

      // from under the knot, straight down a little (over the window's floating tail) …
      const drop = fy + 34;
      const points: Point[] = [[fx, drop]];
      // … then it falls, lies loose with a soft dip over the foot of the castle, and turns
      // gently down into the margin
      let y: number;
      if (fx - x > 480) {
        // wide screens: room for a long, loose dip
        const sag = Math.max(fy + 130, heroBottom + 40);
        points.push([lerp(fx, x, 0.07), sag - 15]);
        points.push([lerp(fx, x, 0.45), sag + 55]);
        points.push([lerp(fx, x, 0.85), sag + 40]);
        points.push([x, sag + 170]);
        y = sag + 390;
      } else {
        // narrow ones: one soft swing into the margin, clear of the heading below
        const sag = Math.max(fy + 70, heroBottom + 10);
        points.push([lerp(fx, x, 0.5), sag]);
        points.push([x + 2, sag + 110]);
        y = sag + 330;
      }
      // down the margin in slow, uneven waves
      for (; y < ty - 260; y += 220) {
        points.push([x + sway * Math.sin(y / 260) + sway * 0.4 * Math.sin(y / 97), y]);
      }
      points.push([x + sway * 0.3, ty - 90]);
      // and across to the lanterns, sagging a little before the bow
      points.push([lerp(x, tx, 0.5), ty + 34]);
      points.push([tx, ty]);

      // the straight drop, then the curve (its phantom point far above keeps it leaving
      // straight down, without a hook)
      const d = `M${fx.toFixed(1)} ${(fy + 3).toFixed(1)} L${fx.toFixed(1)} ${drop.toFixed(1)}${smooth(points, [fx, drop - 400])}`;
      for (const p of paths) p.setAttribute("d", d);
      knot.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);
      bottom = ty + 34;
      // only as tall as the string itself: a taller box would lengthen the page
      root.style.height = `${Math.ceil(bottom + 40)}px`;
      draw();
    };

    let pending = 0;
    const remeasure = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(measure);
    };
    const resized = new ResizeObserver(remeasure);
    resized.observe(document.body);
    // the window rises into place as the page opens; measure again once it has
    const settled = window.setTimeout(remeasure, 1400);
    document.fonts?.ready.then(remeasure);
    window.addEventListener("scroll", onScroll, { passive: true });
    still.addEventListener("change", draw);
    remeasure();
    return () => {
      resized.disconnect();
      window.clearTimeout(settled);
      cancelAnimationFrame(pending);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      still.removeEventListener("change", draw);
    };
  }, []);

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-[5] h-0 w-full overflow-visible"
    >
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect ref={shown} x="-50" y="0" width="200%" height="0" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} fill="none" strokeLinecap="round">
        <path data-course="" className="thread-glow" stroke={CORE} strokeWidth="7" />
        <path data-course="" stroke={EDGE} strokeWidth="3.2" />
        <path data-course="" stroke={CORE} strokeWidth="2" />
        <path
          data-course=""
          stroke={STRAND}
          strokeWidth="1"
          strokeLinecap="butt"
          strokeDasharray="2.4 3"
        />
      </g>
      {/* the bow, tied once the string has been drawn all the way */}
      <g ref={bow} className="thread-bow" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke={EDGE} strokeWidth="3.2">
          <path d="M0 0 C-7 -11 -19 -11 -18 -2 C-17 5 -7 3 0 0 Z" />
          <path d="M0 0 C7 -11 19 -11 18 -2 C17 5 7 3 0 0 Z" />
          <path d="M0 0 C-2 7 -7 13 -11 18 M0 0 C3 7 6 13 11 17" />
        </g>
        <g stroke={CORE} strokeWidth="2">
          <path d="M0 0 C-7 -11 -19 -11 -18 -2 C-17 5 -7 3 0 0 Z" />
          <path d="M0 0 C7 -11 19 -11 18 -2 C17 5 7 3 0 0 Z" />
          <path d="M0 0 C-2 7 -7 13 -11 18 M0 0 C3 7 6 13 11 17" />
        </g>
        <circle r="2.6" fill={CORE} stroke={EDGE} strokeWidth="1" />
      </g>
    </svg>
  );
}

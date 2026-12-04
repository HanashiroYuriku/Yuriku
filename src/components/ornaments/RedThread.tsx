"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { speak } from "@/lib/speech";
import type { Talkative } from "@/types/content";

/*
 * The red string of fate (運命の赤い糸). It is tied to Yuriku's little finger in the hero and
 * runs down the edge of the whole page, ending in a bow beside the lanterns in the footer: the
 * way to reach her. It is drawn in two pieces:
 *
 * - `ThreadStart`, inside the floating window, so it rises and falls with her: the knot on her
 *   finger and the string hanging straight down out of the window.
 * - `RedThread`, one SVG over the page, from just above where her piece ends down to the bow.
 *   Where the two meet both run straight down, so the window's gentle float only slides one
 *   along the other and no gap shows.
 */

/** Her little finger, as fractions of the window figure (3 : 4.35). */
const FINGER = { x: 0.27, y: 0.61 };
/** Where her piece of string ends, below the window (also fractions of the figure). */
const DROP = { x: 0.24, y: 1.16 };
/** The figure's own aspect, as a viewBox, so the string keeps a true width. */
const VIEW_W = 300;
const VIEW_H = 435;

const TUG_MS = 1600;

/** Her end of the string: the knot on her finger (a button: tug it) and the string falling. */
export function ThreadStart({ tug }: { tug: Talkative }) {
  const pull = () => {
    const html = document.documentElement;
    if (html.dataset.tug !== undefined) return;
    speak(tug.speech);
    html.dataset.tug = "";
    window.setTimeout(() => delete html.dataset.tug, TUG_MS);
  };
  const fx = FINGER.x * VIEW_W;
  const fy = FINGER.y * VIEW_H;
  const dx = DROP.x * VIEW_W;
  const dy = DROP.y * VIEW_H;
  const d = `M${fx} ${fy} C${fx - 2} ${fy + 70} ${dx} ${dy - 110} ${dx} ${dy}`;
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW_W} ${DROP.y * VIEW_H}`}
        className="pointer-events-none absolute top-0 left-0 z-10 h-[116%] w-full overflow-visible"
      >
        <path
          d={d}
          className="thread-glow"
          fill="none"
          stroke="var(--color-thread)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={d}
          pathLength={1}
          className="thread-local"
          fill="none"
          stroke="var(--color-thread)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <button
        type="button"
        aria-label={tug.label}
        title={tug.label}
        onClick={pull}
        style={{ left: `${FINGER.x * 100}%`, top: `${FINGER.y * 100}%` }}
        className="group/knot absolute z-10 grid size-9 -translate-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span
          aria-hidden="true"
          className="thread-knot absolute top-1/2 left-1/2 size-2.5 -translate-1/2 rounded-full border-[1.5px] border-thread transition-transform duration-300 group-hover/knot:scale-125"
        />
      </button>
    </>
  );
}

/** Where her piece of string ends, set in the window's still (not floating) frame. */
export function ThreadDrop() {
  return (
    <span
      aria-hidden="true"
      data-thread-from=""
      className="pointer-events-none absolute size-0"
      style={{ left: `${DROP.x * 100}%`, top: `${DROP.y * 100}%` }}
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

/** How far in from the page's left edge the string runs: in the margin beside the content. */
function gutter(width: number) {
  return Math.min(104, Math.max(9, (width - 1152) / 4));
}

/** How far down the screen the string has been drawn to, as the visitor scrolls. */
const DRAWN_TO = 0.85;

/**
 * The string down the page: one SVG laid over everything, below the header. Its course is
 * measured from the page (her end, the foot of the hero, the bow by the lanterns) and measured
 * again whenever the page changes size. It draws itself as the visitor scrolls, always a
 * little ahead of the bottom of the screen; under reduced motion it is simply all there.
 */
export function RedThread() {
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  const glow = useRef<SVGPathElement>(null);
  const bow = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = svg.current;
    const path = line.current;
    const halo = glow.current;
    const knot = bow.current;
    if (!root || !path || !halo || !knot) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let total = 0;
    let ys: number[] = [];
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (!total) return;
      let drawn = total;
      const atFoot =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (!still.matches && !atFoot) {
        const target = window.scrollY + window.innerHeight * DRAWN_TO;
        const i = ys.findIndex((y) => y >= target);
        if (i !== -1) drawn = (i / (ys.length - 1)) * total;
      }
      const offset = String(total - drawn);
      path.style.strokeDashoffset = offset;
      halo.style.strokeDashoffset = offset;
      knot.toggleAttribute("data-tied", drawn >= total - 1);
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

      // her end: straight down, overlapping her own piece (which floats up to 8px)
      const start = fy - 16;
      const leave = fy + 4;
      // then one loose drape over the foot of the castle, leaving her straight down and
      // arriving in the margin straight down, so nothing bends sharply
      const sag = Math.max(fy + 60, heroBottom + 30);
      let y = sag + 170;
      const drape = `C${fx.toFixed(1)} ${sag.toFixed(1)} ${x.toFixed(1)} ${(y - 150).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
      // down the margin, wavering a little
      const points: Point[] = [[x, y]];
      for (y += 260; y < ty - 220; y += 260) points.push([x + 6 * Math.sin(y / 170), y]);
      points.push([x + 3, ty - 70]);
      // and across to the lanterns, sagging a little before the bow
      points.push([(x + tx) / 2, ty + 26]);
      points.push([tx, ty]);

      const d = `M${fx.toFixed(1)} ${start.toFixed(1)} L${fx.toFixed(1)} ${leave.toFixed(1)} ${drape}${smooth(points, [x, points[0][1] - 260])}`;
      // only as tall as the string itself: a taller box would lengthen the page
      root.style.height = `${Math.ceil(ty + 40)}px`;
      path.setAttribute("d", d);
      halo.setAttribute("d", d);
      knot.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);

      total = path.getTotalLength();
      const steps = Math.max(2, Math.ceil(total / 6));
      ys = Array.from(
        { length: steps + 1 },
        (_, i) => path.getPointAtLength((i / steps) * total).y,
      );
      for (const p of [path, halo]) p.style.strokeDasharray = `${total} ${total}`;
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
      <path
        ref={glow}
        className="thread-glow"
        fill="none"
        stroke="var(--color-thread)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        ref={line}
        fill="none"
        stroke="var(--color-thread)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* the bow, tied once the string has been drawn all the way */}
      <g
        ref={bow}
        className="thread-bow"
        fill="none"
        stroke="var(--color-thread)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M0 0 C-6 -9 -16 -9 -15 -2 C-14 4 -6 3 0 0 Z" />
        <path d="M0 0 C6 -9 16 -9 15 -2 C14 4 6 3 0 0 Z" />
        <path d="M0 0 C-2 6 -6 11 -9 15 M0 0 C3 6 5 11 9 14" />
        <circle r="1.6" fill="var(--color-thread)" stroke="none" />
      </g>
    </svg>
  );
}

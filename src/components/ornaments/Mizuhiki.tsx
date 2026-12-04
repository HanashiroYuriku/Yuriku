import { cn } from "@/lib/cn";

/*
 * A mizuhiki (水引) cord tied in an awaji-musubi (あわじ結び), the knot on gifts and
 * celebrations that is hard to undo: "ties that last". It binds one section of the page to
 * the next, laid across the seam between them, with its ends fading out to either side.
 *
 * Each cord is a bundle of strands in red and gold: drawn as a dark edge, a red band, a gold
 * band and a fine red centre, layered so the loops pass over and under one another.
 */

/** The shapes of the knot, centred on 0,0. */
const TAIL_LEFT = "M-132 5 C-90 5 -40 5 -6 4";
const TAIL_RIGHT = "M132 5 C90 5 40 5 6 4";
const TOP_LOOP = "M-5 5 C-15 -8 -11 -25 0 -25 C11 -25 15 -8 5 5";
const LEFT_LOOP = "M2 3 C-12 -9 -36 -15 -38 -1 C-39 12 -16 14 -3 6";
const RIGHT_LOOP = "M-2 3 C12 -9 36 -15 38 -1 C39 12 16 14 3 6";
/** The top loop's left leg again, laid over the left loop so they look woven. */
const TOP_OVER = "M-5 5 C-12 -4 -13 -14 -9 -20";
const ENDS = "M-3 7 C-6 15 -11 21 -17 26 M3 7 C6 15 11 21 17 26";

/** One cord: a dark edge, red, gold and a fine red centre. */
function Cord({ d }: { d: string }) {
  return (
    <g>
      <path d={d} stroke="#7d2236" strokeWidth="7.2" />
      <path d={d} stroke="var(--color-thread)" strokeWidth="5.8" />
      <path d={d} stroke="var(--color-gold)" strokeWidth="3.2" />
      <path d={d} stroke="#c43c53" strokeWidth="1.1" />
    </g>
  );
}

type MizuhikiProps = {
  /** Unique on the page: names the fade of the cord's ends. */
  id: string;
  className?: string;
};

export function Mizuhiki({ id, className }: MizuhikiProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-132 -32 264 64"
      className={cn("h-auto w-[min(17rem,72vw)] overflow-visible", className)}
    >
      <defs>
        {/* the ends of the cord fade into the page on either side */}
        <linearGradient
          id={`${id}-fade`}
          x1="-132"
          x2="132"
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fff" />
          <stop offset="0.7" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="-140" y="-40" width="280" height="80">
          <rect x="-140" y="-40" width="280" height="80" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="drop-shadow-[0_2px_2px_rgb(43_35_80/0.25)]"
      >
        <g mask={`url(#${id}-mask)`}>
          <Cord d={TAIL_LEFT} />
          <Cord d={TAIL_RIGHT} />
        </g>
        <Cord d={TOP_LOOP} />
        <Cord d={LEFT_LOOP} />
        <Cord d={RIGHT_LOOP} />
        <Cord d={TOP_OVER} />
        <Cord d={ENDS} />
      </g>
    </svg>
  );
}

/**
 * A mizuhiki laid across the seam between two sections: put it between them in the page. It
 * takes no room; it sits half over each, above both.
 */
export function MizuhikiTie({ id, className }: MizuhikiProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none relative z-10 h-0", className)}>
      <Mizuhiki id={id} className="absolute top-0 left-1/2 -translate-1/2" />
    </div>
  );
}

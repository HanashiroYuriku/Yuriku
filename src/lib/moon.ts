/** Length of a lunar cycle (new moon to new moon), in days. */
const SYNODIC_MONTH = 29.530588853;
/** A known new moon: 6 January 2000, 18:14 UTC. */
const REFERENCE_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
const DAY = 86_400_000;

/**
 * Where the moon is in its cycle on `date`, from 0 to 1: 0 new, 0.25 first quarter, 0.5 full,
 * 0.75 last quarter. Accurate to about a day, which is plenty for a picture.
 */
export function moonPhase(date: Date): number {
  const days = (date.getTime() - REFERENCE_NEW_MOON) / DAY;
  const age = ((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  return age / SYNODIC_MONTH;
}

/** The lit fraction of the disc for a phase, from 0 (new) to 1 (full). */
export function illumination(phase: number): number {
  return (1 - Math.cos(2 * Math.PI * phase)) / 2;
}

/**
 * SVG path of the moon's dark part for a disc of radius r centred on (0, 0), as seen from the
 * northern hemisphere (waxing moons are lit on the right). Returns null when the moon is full.
 *
 * The shadow is one half of the disc plus or minus half an ellipse: the terminator, whose
 * width shrinks to nothing at the quarters.
 */
export function moonShadowPath(phase: number, r: number): string | null {
  if (illumination(phase) > 0.995) return null;
  const e = Math.abs(Math.cos(2 * Math.PI * phase)) * r;
  const waxing = phase < 0.5;
  // half disc on the dark side (left while waxing, right while waning)…
  const half = `M0,${-r}A${r},${r} 0 0 ${waxing ? 0 : 1} 0,${r}`;
  // …then back up along the terminator, bulging into the lit side for a crescent
  // and into the dark side for a gibbous moon
  const crescent = phase < 0.25 || phase > 0.75;
  const sweep = waxing ? (crescent ? 0 : 1) : crescent ? 1 : 0;
  return `${half}A${e.toFixed(2)},${r} 0 0 ${sweep} 0,${-r}Z`;
}

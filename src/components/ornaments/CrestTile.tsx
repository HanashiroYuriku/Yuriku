import { cn } from "@/lib/cn";
import { JasmineKamon } from "./JasmineKamon";

type CrestTileProps = {
  /** Width of the crest in px; the tile is a little larger around it. */
  size?: number;
  /** Placement. */
  className?: string;
  /**
   * `night`: gold on night blue, as in the footer. `soft`: amethyst on pale lavender, for
   * light paper where the night tile would be too heavy.
   */
  tone?: "night" | "soft";
};

/**
 * The Hanashiro crest as it appears in the footer: the detailed jasmine kamon in gold on a
 * night-blue hexagonal tile; the soft tone is the same crest in amethyst on pale lavender.
 */
export function CrestTile({ size = 40, className, tone = "night" }: CrestTileProps) {
  const soft = tone === "soft";
  const tile = Math.round(size * 1.24);
  return (
    <span
      aria-hidden="true"
      style={{ width: tile, height: tile }}
      className={cn(
        "grid shrink-0 place-items-center [clip-path:polygon(50%_0,93.3%_25%,93.3%_75%,50%_100%,6.7%_75%,6.7%_25%)]",
        soft ? "bg-amethyst-light/35" : "bg-night",
        className,
      )}
    >
      <JasmineKamon size={size} detailed className={soft ? "text-amethyst" : "text-gold"} />
    </span>
  );
}

import { cn } from "@/lib/cn";
import { JasmineKamon } from "./JasmineKamon";

type CrestTileProps = {
  /** Width of the crest in px; the tile is a little larger around it. */
  size?: number;
  /** Placement. */
  className?: string;
};

/**
 * The Hanashiro crest as it appears in the footer: the detailed jasmine kamon in gold on a
 * night-blue hexagonal tile, so it reads the same on light paper and on the dusk sky.
 */
export function CrestTile({ size = 40, className }: CrestTileProps) {
  const tile = Math.round(size * 1.24);
  return (
    <span
      aria-hidden="true"
      style={{ width: tile, height: tile }}
      className={cn(
        "grid shrink-0 place-items-center bg-night [clip-path:polygon(50%_0,93.3%_25%,93.3%_75%,50%_100%,6.7%_75%,6.7%_25%)]",
        className,
      )}
    >
      <JasmineKamon size={size} detailed className="text-gold" />
    </span>
  );
}

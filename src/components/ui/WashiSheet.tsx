import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type WashiSheetProps = {
  children: ReactNode;
  /** Layout and padding of the content (the sheet itself always fills the box). */
  className?: string;
};

/**
 * A loose sheet of handmade washi: unbleached (生成り) and fibrous, with the soft, torn
 * "deckle" edge that hand-made paper has. The paper is its own layer behind the content, so
 * only the paper is roughened by the SVG filter, never the text or pictures.
 */
export function WashiSheet({ children, className }: WashiSheetProps) {
  return (
    <div className={cn("relative isolate", className)}>
      <svg aria-hidden="true" focusable="false" className="absolute size-0">
        <filter id="washi-deckle" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="5" />
          <feDisplacementMap
            in="SourceGraphic"
            scale="10"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div aria-hidden="true" className="washi-sheet absolute inset-0 -z-10 washi" />
      {children}
    </div>
  );
}

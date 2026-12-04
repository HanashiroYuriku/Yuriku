import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type WashiSheetProps = {
  children: ReactNode;
  as?: ElementType;
  /** Layout and padding of the content (the sheet itself always fills the box). */
  className?: string;
  style?: CSSProperties;
};

/**
 * A loose sheet of handmade washi: unbleached (生成り) and fibrous, with the soft, torn
 * "deckle" edge that hand-made paper has. The paper is its own layer behind the content, so
 * only the paper is roughened by the SVG filter (`PaperFilters`, in the layout), never the
 * text or pictures.
 */
export function WashiSheet({ children, as: Tag = "div", className, style }: WashiSheetProps) {
  return (
    <Tag className={cn("relative isolate", className)} style={style}>
      <div aria-hidden="true" className="washi-sheet absolute inset-0 -z-10 washi" />
      {children}
    </Tag>
  );
}

import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Lift slightly on hover (for cards that are, or contain, links). */
  interactive?: boolean;
};

/** A sheet of washi paper with a thin gold edge. */
export function Card({ children, as: Tag = "div", className, interactive = false }: CardProps) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-card border border-gold/35 bg-white/70 washi shadow-paper",
        interactive &&
          "transition duration-500 ease-(--ease-soft) hover:-translate-y-1 hover:border-gold/70 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

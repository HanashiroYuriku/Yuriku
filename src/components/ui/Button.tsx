import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: "primary" | "ghost";
  children: ReactNode;
};

const variants = {
  primary:
    "bg-jasmine text-twilight shadow-glow hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(214_178_94/0.8),0_0_48px_-4px_rgb(246_217_168/0.8)]",
  ghost:
    "text-jasmine ring-1 ring-jasmine/45 ring-inset hover:bg-jasmine/10 hover:ring-gold hover:-translate-y-0.5",
} as const;

/** A link styled as a button. All site "buttons" navigate, so they are anchors. */
export function Button({ href, variant = "primary", className, children, ...rest }: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition duration-300 ease-(--ease-soft)",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

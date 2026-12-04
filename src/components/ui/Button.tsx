import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: "primary" | "ghost";
  children: ReactNode;
};

const variants = {
  // a slip of washi with a finely torn edge, lifting and straightening on hover
  primary: "-rotate-1 px-7 text-twilight hover:-translate-y-0.5 hover:rotate-0",
  // handwriting with a wavy gold underline, like the links on the project cards
  ghost:
    "px-3 text-jasmine underline decoration-horizon-gold/70 decoration-wavy decoration-1 underline-offset-[6px] hover:-translate-y-0.5 hover:decoration-horizon-gold",
} as const;

/**
 * A link styled as a button. All site "buttons" navigate, so they are anchors; a path to
 * another page ("/…") goes through next/link, an in-page "#…" or outside address stays a plain <a>.
 */
export function Button({ href, variant = "primary", className, children, ...rest }: ButtonProps) {
  const Anchor = href.startsWith("/") ? Link : "a";
  return (
    <Anchor
      href={href}
      className={cn(
        "relative isolate inline-flex min-h-11 items-center justify-center gap-2 py-2 font-hand text-lg transition duration-300 ease-(--ease-soft)",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {variant === "primary" && (
        <span aria-hidden="true" className="washi-slip absolute inset-0 -z-10 washi" />
      )}
      {children}
    </Anchor>
  );
}

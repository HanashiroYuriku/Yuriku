import type { SVGProps } from "react";
import type { SocialIconName } from "@/types/content";

type SocialIconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: SocialIconName;
  size?: number | string;
};

/**
 * Small line marks for the social links, drawn for this site in one ink colour (currentColor)
 * so they sit on paper and lanterns like the rest of the ornaments. Decorative only: the link
 * itself carries the accessible name.
 */
export function SocialIcon({ name, size = 24, ...rest }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {name === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </>
      ) : name === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.8 6.6 12 12.6l8.2-6" />
        </>
      ) : (
        <path d="M13.8 3v12.4a3.6 3.6 0 1 1-3.6-3.6M13.8 3c0 2.7 2.1 4.8 4.8 4.8" />
      )}
    </svg>
  );
}

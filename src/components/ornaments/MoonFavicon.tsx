"use client";

import { useEffect } from "react";
import { moonShadowPath } from "@/lib/moon";
import { getTonight } from "@/lib/tonight";

const R = 38;

/**
 * Turns the browser tab's icon into tonight's moon, in its real phase, once the page is open.
 * The jasmine crest in app/icon.svg stays the icon for bookmarks, search results and anything
 * that reads the page without running it. Renders nothing itself.
 */
export function MoonFavicon() {
  useEffect(() => {
    const shadow = moonShadowPath(getTonight().phase, R);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100">` +
      `<rect x="-50" y="-50" width="100" height="100" rx="22" fill="#2b2350"/>` +
      `<circle r="${R}" fill="#f3e2b5"/>` +
      (shadow ? `<path d="${shadow}" fill="#231c45" opacity="0.9"/>` : "") +
      `<circle r="${R}" fill="none" stroke="#fffaf0" stroke-opacity="0.55" stroke-width="2.5"/>` +
      `</svg>`;
    const href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    const icons = document.querySelectorAll<HTMLLinkElement>("link[rel~='icon']");
    if (icons.length) {
      icons.forEach((link) => {
        link.href = href;
        link.type = "image/svg+xml";
        link.removeAttribute("sizes");
      });
    } else {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.href = href;
      document.head.appendChild(link);
    }
  }, []);
  return null;
}

"use client";

import { useEffect } from "react";

/**
 * Pauses the animations inside every `[data-pause-offscreen]` element while it is out of view
 * (it gets `data-offscreen`; see globals.css), so a section full of moving things costs
 * nothing once the visitor has scrolled past it. Sections lower down use
 * `content-visibility: auto` (`.skip-offscreen`) instead; the hero cannot, as it is what the
 * page opens on.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const targets = document.querySelectorAll("[data-pause-offscreen]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      // wake a little before it scrolls back in, so nothing is caught standing still
      { rootMargin: "120px 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return null;
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A flag that turns itself off again: `flash()` sets it for `ms` milliseconds. Flashing again
 * while it is on restarts the clock. Timers are cleared on unmount.
 */
export function useFlash(ms: number): [on: boolean, flash: () => void] {
  const [on, setOn] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = useCallback(() => {
    window.clearTimeout(timer.current);
    setOn(true);
    timer.current = window.setTimeout(() => setOn(false), ms);
  }, [ms]);

  return [on, flash];
}

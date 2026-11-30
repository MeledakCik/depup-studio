"use client";

import { useSyncExternalStore } from "react";

const richMotionQuery = "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function deviceHints() {
  return navigator as Navigator & {
    deviceMemory?: number;
    connection?: EventTarget & { saveData?: boolean };
  };
}

export function motionEnabled() {
  const { connection, deviceMemory, hardwareConcurrency } = deviceHints();
  return window.matchMedia(richMotionQuery).matches
    && (hardwareConcurrency || 8) > 4
    && (deviceMemory ?? 8) > 4
    && !connection?.saveData;
}

function subscribe(notify: () => void) {
  const media = window.matchMedia(richMotionQuery);
  const { connection } = deviceHints();
  media.addEventListener("change", notify);
  connection?.addEventListener("change", notify);
  return () => {
    media.removeEventListener("change", notify);
    connection?.removeEventListener("change", notify);
  };
}

// Deliver readable, static HTML until the browser opts into the effects.
export function useMotionEnabled(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, motionEnabled, () => null);
}

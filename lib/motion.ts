"use client";

import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: no-preference)";

function deviceHints() {
  return navigator as Navigator & {
    deviceMemory?: number;
    connection?: EventTarget & { saveData?: boolean };
  };
}

export function motionEnabled() {
  return window.matchMedia(motionQuery).matches;
}

// Low-powered devices keep motion, but use lighter scene settings and a lower frame rate.
export function isLiteMotionDevice() {
  const { connection, deviceMemory, hardwareConcurrency } = deviceHints();
  return window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
    || (hardwareConcurrency ?? 8) <= 4
    || (deviceMemory ?? 8) <= 4
    || Boolean(connection?.saveData);
}

function subscribe(notify: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", notify);
  return () => {
    media.removeEventListener("change", notify);
  };
}

// Deliver readable, static HTML until the browser opts into the effects.
export function useMotionEnabled(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, motionEnabled, () => null);
}

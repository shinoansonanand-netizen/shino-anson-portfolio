"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(callback: () => void): () => void {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Tracks whether the viewport has scrolled past a vertical pixel threshold.
 */
export function useScrolled(threshold = 12): boolean {
  const getSnapshot = useCallback(
    () => window.scrollY > threshold,
    [threshold],
  );

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribeScroll(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Tracks whether the viewport has scrolled past `thresholdPx` to support sticky header
 * styling fallback in browsers without `@container scroll-state(stuck: top)`.
 */
export function useStickyState(thresholdPx = 12): boolean {
  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.scrollY > thresholdPx;
  }, [thresholdPx]);

  return useSyncExternalStore(subscribeScroll, getSnapshot, getServerSnapshot);
}

"use client";

import { useSyncExternalStore } from "react";
import { isWebGLAvailable } from "@/lib/webgl";

function subscribeNoop(): () => void {
  return () => {};
}

function getClientSnapshot(): boolean | null {
  return isWebGLAvailable();
}

function getServerSnapshot(): boolean | null {
  return null;
}

/**
 * SSR-safe hook returning `null` during SSR/initial hydration and a boolean
 * indicating client WebGL availability immediately after hydration.
 */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
}

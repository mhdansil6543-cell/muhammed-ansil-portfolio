"use client";

import { useSyncExternalStore } from "react";
import { isWebGLAvailable } from "@/lib/webgl";

function subscribeNoop(): () => void {
  return () => {};
}

function getClientSnapshot(): boolean {
  return isWebGLAvailable();
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * SSR-safe hook returning whether the current browser can create a WebGL rendering context.
 */
export function useWebGLSupport(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
}

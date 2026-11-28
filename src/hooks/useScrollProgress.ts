"use client";

import type { RefObject } from "react";
import { useScroll } from "motion/react";

export interface ScrollProgressOptions {
  target?: RefObject<HTMLElement | null>;
  offset?: NonNullable<Parameters<typeof useScroll>[0]>["offset"];
}

/**
 * Reusable scroll-progress hook delegating to Motion's compositor-accelerated `useScroll`
 * without attaching redundant React state scroll listeners.
 */
export function useScrollProgress(options?: ScrollProgressOptions) {
  return useScroll(
    options?.target
      ? {
          target: options.target,
          offset: options.offset ?? ["start end", "end start"],
        }
      : undefined,
  );
}

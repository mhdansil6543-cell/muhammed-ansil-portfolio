"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

export interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Root Motion accessibility boundary respecting `prefers-reduced-motion`.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

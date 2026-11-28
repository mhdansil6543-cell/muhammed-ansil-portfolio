"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "motion/react";

export interface HeroRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Accessible Motion entrance wrapper using compositor transforms only and keeping
 * initial opacity at 1 so SSR, LCP, and reduced-motion views never hide content.
 */
export function HeroReveal({
  children,
  delay = 0,
  yOffset = 14,
  className,
}: HeroRevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 1, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

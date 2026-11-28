"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeIn, VIEWPORT_TRIGGER } from "./animationVariants";

export interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Provides smooth visual continuity and opacity arrival across section boundaries.
 */
export function AnimatedSection({ children, className }: AnimatedSectionProps) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_TRIGGER}
      className={className}
    >
      {children}
    </motion.div>
  );
}

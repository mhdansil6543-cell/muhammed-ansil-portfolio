"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { CINEMATIC_EASE, VIEWPORT_TRIGGER } from "./animationVariants";

export interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Provides Hero-matching scale & upward settle continuity as each section enters the viewport.
 */
export function AnimatedSection({ children, className }: AnimatedSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0.9, y: 18, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_TRIGGER}
      transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

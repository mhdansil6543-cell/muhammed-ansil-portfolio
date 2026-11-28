"use client";

import { useSpring } from "motion/react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

/**
 * Subtle top viewport progress indicator driven by compositor `scaleX`.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScrollProgress();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: reducedMotion ? scrollYProgress : smoothProgress,
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#5EEAD4]"
    />
  );
}

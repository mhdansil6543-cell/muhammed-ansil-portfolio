"use client";

import { useRef, type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export interface ParallaxElementProps {
  children?: ReactNode;
  offsetY?: number;
  className?: string;
}

/**
 * Subtle compositor-only vertical parallax layer tied to its own viewport travel
 * and automatically neutralized when `prefers-reduced-motion` is enabled.
 */
export function ParallaxElement({
  children,
  offsetY = 24,
  className,
}: ParallaxElementProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScrollProgress({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [offsetY, -offsetY],
  );

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

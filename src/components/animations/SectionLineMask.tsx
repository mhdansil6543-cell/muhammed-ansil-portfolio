"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { CINEMATIC_EASE } from "./animationVariants";

export interface SectionLineMaskProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered upward reveal observing the outer unshifted container ref
 * with full opacity so masked headlines always reveal crisply on viewport entry.
 */
export function SectionLineMask({
  children,
  delay = 0.06,
  className,
}: SectionLineMaskProps) {
  const triggerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(triggerRef, { once: true, amount: 0.01 });

  return (
    <span
      ref={triggerRef}
      className="inline-block overflow-hidden align-bottom"
    >
      <motion.span
        initial={{ y: "90%" }}
        animate={isInView ? { y: "0%" } : { y: "90%" }}
        transition={{ duration: 0.6, delay, ease: CINEMATIC_EASE }}
        className={className ? `inline-block ${className}` : "inline-block"}
      >
        {children}
      </motion.span>
    </span>
  );
}

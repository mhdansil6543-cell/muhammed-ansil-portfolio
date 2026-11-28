"use client";

import { useRef, type ReactNode } from "react";
import { motion, useTransform } from "motion/react";
import { CINEMATIC_EASE } from "@/components/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export interface HeroRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/**
 * Subtle above-the-fold reveal keeping initial opacity visible for immediate LCP
 * while smoothly sliding content into final rest position.
 */
export function HeroReveal({
  children,
  delay = 0,
  yOffset = 14,
  className,
}: HeroRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface HeroLineMaskProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial line-by-line upward reveal inside an overflow-clipped mask,
 * neutralized automatically by `<MotionConfig reducedMotion="user">`.
 */
export function HeroLineMask({
  children,
  delay = 0.08,
  className,
}: HeroLineMaskProps) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.65, delay, ease: CINEMATIC_EASE }}
        className={className ? `block ${className}` : "block"}
      >
        {children}
      </motion.span>
    </span>
  );
}

export interface HeroStageEntranceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Gently settles the central 3D hero viewport into place on initial load.
 */
export function HeroStageEntrance({
  children,
  className,
}: HeroStageEntranceProps) {
  return (
    <motion.div
      initial={{ opacity: 0.85, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.08, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface HeroScrollChoreographyProps {
  glowLayer: ReactNode;
  stageLayer: ReactNode;
  contentLayers: ReactNode;
  className?: string;
}

/**
 * Coordinates seamless scroll parallax and lighting fade as visitor scrolls from Hero into About.
 */
export function HeroScrollChoreography({
  glowLayer,
  stageLayer,
  contentLayers,
  className,
}: HeroScrollChoreographyProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScrollProgress({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, 56]);
  const bgOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [1, 0.25],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, 28],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1, 1] : [1, 0.35],
  );

  return (
    <div ref={sectionRef} className={className}>
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, opacity: bgOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        {glowLayer}
      </motion.div>

      {stageLayer}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex flex-1 flex-col"
      >
        {contentLayers}
      </motion.div>
    </div>
  );
}

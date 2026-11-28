import type { Variants } from "motion/react";

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_TRIGGER = {
  once: true,
  amount: 0.16,
} as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: CINEMATIC_EASE },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: CINEMATIC_EASE },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: CINEMATIC_EASE },
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -26 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: CINEMATIC_EASE },
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 26 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: CINEMATIC_EASE },
  },
};

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: CINEMATIC_EASE },
  },
};

/**
 * Lightweight blur reveal intended only for compact badges/labels (never full-section blurs).
 */
export const blurReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(5px)", y: 8 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.5, ease: CINEMATIC_EASE },
  },
};

export const clipUpReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.65, ease: CINEMATIC_EASE },
  },
};

export const clipMediaReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.03,
    clipPath: "inset(10% 0 10% 0)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0 0% 0)",
    transition: { duration: 0.7, ease: CINEMATIC_EASE },
  },
};

export function createStaggerContainer(
  staggerChildren = 0.08,
  delayChildren = 0.05,
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const staggerContainer: Variants = createStaggerContainer(0.08, 0.05);

export const interactiveHover = {
  y: -2,
  transition: { duration: 0.2, ease: CINEMATIC_EASE },
};

export const lineMaskReveal: Variants = {
  hidden: {
    y: "100%",
  },
  visible: {
    y: "0%",
    transition: { duration: 0.65, ease: CINEMATIC_EASE },
  },
};

export const REVEAL_VARIANTS = {
  fadeIn,
  fadeUp,
  fadeDown,
  slideLeft,
  slideRight,
  scaleReveal,
  blurReveal,
  clipUpReveal,
  clipMediaReveal,
  lineMaskReveal,
} as const;

export type RevealVariantName = keyof typeof REVEAL_VARIANTS;

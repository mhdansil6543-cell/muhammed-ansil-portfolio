"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  CINEMATIC_EASE,
  REVEAL_VARIANTS,
  VIEWPORT_TRIGGER,
  type RevealVariantName,
} from "./animationVariants";

const MOTION_TAGS = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
  span: motion.span,
  p: motion.p,
} as const;

export interface RevealProps {
  children: ReactNode;
  variant?: RevealVariantName;
  delay?: number;
  immediate?: boolean;
  className?: string;
  as?: keyof typeof MOTION_TAGS;
}

/**
 * Reusable reveal wrapper driving viewport-triggered or immediate entrance animations
 * from centralized shared Motion variants.
 */
export function Reveal({
  children,
  variant = "fadeUp",
  delay = 0,
  immediate = false,
  className,
  as = "div",
}: RevealProps) {
  const Component = MOTION_TAGS[as];
  const baseVariant = REVEAL_VARIANTS[variant];
  const variants =
    delay > 0
      ? {
          hidden: baseVariant.hidden,
          visible: {
            ...baseVariant.visible,
            transition: {
              duration: 0.6,
              ease: CINEMATIC_EASE,
              delay,
            },
          },
        }
      : baseVariant;

  if (immediate) {
    return (
      <Component
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_TRIGGER}
      className={className}
    >
      {children}
    </Component>
  );
}

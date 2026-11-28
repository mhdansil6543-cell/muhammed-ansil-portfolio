"use client";

import { useMemo, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  createStaggerContainer,
  REVEAL_VARIANTS,
  VIEWPORT_TRIGGER,
  type RevealVariantName,
} from "./animationVariants";

const CONTAINER_TAGS = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
} as const;

const ITEM_TAGS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
} as const;

export interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
  className?: string;
  as?: keyof typeof CONTAINER_TAGS;
}

/**
 * Reusable staggered parent container orchestrating sequential child entrance animations.
 */
export function StaggerContainer({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.04,
  immediate = false,
  className,
  as = "div",
}: StaggerContainerProps) {
  const Component = CONTAINER_TAGS[as];
  const variants = useMemo(
    () => createStaggerContainer(staggerDelay, delayChildren),
    [delayChildren, staggerDelay],
  );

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

export interface StaggerItemProps {
  children: ReactNode;
  variant?: RevealVariantName;
  className?: string;
  as?: keyof typeof ITEM_TAGS;
}

/**
 * Reusable child item synchronized automatically with its enclosing `StaggerContainer`.
 */
export function StaggerItem({
  children,
  variant = "fadeUp",
  className,
  as = "div",
}: StaggerItemProps) {
  const Component = ITEM_TAGS[as];

  return (
    <Component variants={REVEAL_VARIANTS[variant]} className={className}>
      {children}
    </Component>
  );
}

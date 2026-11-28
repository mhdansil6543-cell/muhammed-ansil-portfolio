import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface GradientTextProps {
  children: ReactNode;
  variant?: "primary" | "accent";
  as?: "span" | "strong" | "em";
  className?: string;
}

/**
 * Renders text with the brand violet-to-cyan gradient and an accessible Forced Colors fallback.
 */
export function GradientText({
  children,
  variant = "accent",
  as: Component = "span",
  className,
}: GradientTextProps) {
  return (
    <Component
      className={cn(
        variant === "primary" ? "gradient-text" : "gradient-text-accent",
        className,
      )}
    >
      {children}
    </Component>
  );
}

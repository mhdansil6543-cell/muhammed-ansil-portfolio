import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/types/portfolio";

type SectionSurface = "default" | "surface" | "subtle";

export interface SectionWrapperProps {
  id: SectionId;
  children: ReactNode;
  labelledby?: string;
  surface?: SectionSurface;
  className?: string;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-transparent",
  surface: "bg-surface/45 border-y border-border/70",
  subtle: "bg-surface/25 border-y border-border/50",
};

/**
 * Semantic section wrapper providing consistent vertical rhythm, sticky-header scroll offset,
 * and programmatic focus support (`tabIndex={-1}`) for fragment navigation and scrollspy.
 */
export function SectionWrapper({
  id,
  children,
  labelledby,
  surface = "default",
  className,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={labelledby}
      className={cn(
        "relative scroll-mt-20 py-16 sm:py-20 lg:py-28",
        SURFACE_CLASSES[surface],
        className,
      )}
    >
      {children}
    </section>
  );
}

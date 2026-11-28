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
  surface:
    "border-y border-border/45 bg-gradient-to-b from-surface/55 via-surface/35 to-background/60",
  subtle:
    "border-y border-border/35 bg-gradient-to-b from-surface/35 via-surface/20 to-background/45",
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

import type { ReactNode } from "react";
import {
  SectionAtmosphere,
  type SectionAtmosphereVariant,
} from "@/components/animations";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/types/portfolio";

type SectionSurface = "default" | "surface" | "subtle";

export interface SectionWrapperProps {
  id: SectionId;
  children: ReactNode;
  labelledby?: string;
  surface?: SectionSurface;
  atmosphere?: SectionAtmosphereVariant | false;
  className?: string;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  default: "bg-transparent",
  surface: "bg-transparent",
  subtle: "bg-transparent",
};

/**
 * Seamless single-page section wrapper sharing one continuous dark canvas with
 * feather-masked atmospheric lighting and zero horizontal divider seams.
 */
export function SectionWrapper({
  id,
  children,
  labelledby,
  surface = "default",
  atmosphere = "violet-right",
  className,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={labelledby}
      className={cn(
        "relative scroll-mt-20 overflow-hidden py-16 sm:py-20 lg:py-24",
        SURFACE_CLASSES[surface],
        className,
      )}
    >
      {atmosphere !== false ? <SectionAtmosphere variant={atmosphere} /> : null}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

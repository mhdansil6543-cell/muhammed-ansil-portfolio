import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export interface SceneLoaderProps {
  label?: string;
  className?: string;
}

/**
 * Accessible loading state matching the 3D stage footprint to prevent layout shift (CLS).
 */
export function SceneLoader({
  label = "Initializing 3D Scene",
  className,
}: SceneLoaderProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-[22rem] sm:min-h-[26rem] lg:min-h-[30rem] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/90 p-5 sm:p-6 shadow-[0_24px_64px_rgb(0_0_0_/_0.55)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <Badge variant="secondary" mono>
          3D Stage · Module 2.1
        </Badge>
        <span className="font-mono text-xs text-muted">Loading</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-4 py-8 text-center">
        <progress aria-label="Loading 3D scene" className="loading-spinner" />
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-border/80 pt-3 font-mono text-[0.75rem] text-muted">
        <span>WebGL Renderer</span>
        <span>Preparing</span>
      </div>
    </div>
  );
}

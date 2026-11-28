import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import type { SceneLifecycleStatus } from "@/types/three";

export interface SceneLoaderProps {
  status?: SceneLifecycleStatus;
  label?: string;
  className?: string;
}

const STATUS_LABELS: Record<SceneLifecycleStatus, string> = {
  INITIALIZING: "Initializing 3D Scene",
  RENDERER_READY: "Loading 3D Avatar",
  SCENE_READY: "Preparing Character Rig",
  ANIMATION_READY: "Avatar Ready",
  ERROR: "Fallback Activated",
};

/**
 * Accessible loading state matching the 3D stage footprint to prevent layout shift (CLS).
 */
export function SceneLoader({
  status = "INITIALIZING",
  label,
  className,
}: SceneLoaderProps) {
  const displayLabel = label ?? STATUS_LABELS[status];

  return (
    <div
      className={cn(
        "relative flex min-h-[22rem] sm:min-h-[26rem] lg:min-h-[30rem] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/95 p-5 sm:p-6 shadow-[0_24px_64px_rgb(0_0_0_/_0.55)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <Badge variant="secondary" mono>
          3D Avatar · Module 2.2
        </Badge>
        <span className="font-mono text-xs text-muted">{status}</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-4 py-8 text-center">
        <progress aria-label="Loading 3D avatar" className="loading-spinner" />
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {displayLabel}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-border/80 pt-3 font-mono text-[0.75rem] text-muted">
        <span>WebGL Renderer</span>
        <span>{status === "INITIALIZING" ? "Preparing" : "Loading GLB"}</span>
      </div>
    </div>
  );
}

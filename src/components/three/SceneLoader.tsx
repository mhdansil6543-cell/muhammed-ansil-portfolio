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
 * Seamless borderless loading state matching the 3D hero stage footprint to prevent CLS.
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
        "relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-background/90 p-6 text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-64 rounded-full bg-[#22D3EE]/12 blur-3xl"
      />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <progress aria-label="Loading 3D avatar" className="loading-spinner" />
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {displayLabel}
        </p>
      </div>
    </div>
  );
}

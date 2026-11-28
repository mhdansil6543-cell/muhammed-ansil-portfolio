import { Box } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { SceneFallbackProps, SceneFallbackReason } from "@/types/three";

const REASON_LABELS: Record<SceneFallbackReason, string> = {
  "reduced-motion": "Reduced Motion Active",
  "webgl-unsupported": "WebGL Unavailable",
  "context-lost": "WebGL Context Lost",
  timeout: "Initialization Timeout",
  error: "Static Fallback Active",
};

/**
 * Accessible static fallback for the 3D hero viewport when WebGL is unsupported,
 * context is lost, initialization times out, or an unexpected render error occurs.
 */
export function SceneFallback({
  reducedMotion = false,
  reason,
}: SceneFallbackProps) {
  const effectiveReason: SceneFallbackReason =
    reason ?? (reducedMotion ? "reduced-motion" : "webgl-unsupported");

  return (
    <div className="relative flex min-h-[22rem] sm:min-h-[26rem] lg:min-h-[30rem] w-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/90 p-5 sm:p-6 shadow-[0_24px_64px_rgb(0_0_0_/_0.55)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-[#8B5CF6]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-[#22D3EE]/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary" mono>
          <Box aria-hidden="true" className="size-3.5" />
          3D Stage · Static Fallback
        </Badge>
        <span className="font-mono text-xs text-muted">
          {REASON_LABELS[effectiveReason]}
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 shadow-[0_0_32px_rgb(139_92_246_/_0.2)]">
          <Box aria-hidden="true" className="size-7 text-secondary" />
        </div>
        <p className="font-display text-lg font-semibold text-foreground">
          Interactive 3D Hero Environment
        </p>
        <p className="mt-2 max-w-xs text-sm text-muted">
          {effectiveReason === "timeout"
            ? "WebGL initialization took too long, so a lightweight static fallback is shown."
            : "Displaying an accessible static backdrop because WebGL rendering is unavailable."}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3 font-mono text-[0.75rem] text-muted">
        <span>three · @react-three/fiber</span>
        <span className="text-secondary">Fallback Ready</span>
      </div>
    </div>
  );
}

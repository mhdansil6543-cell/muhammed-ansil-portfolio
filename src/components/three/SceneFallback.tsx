import { Box } from "lucide-react";
import type { SceneFallbackProps, SceneFallbackReason } from "@/types/three";

const REASON_LABELS: Record<SceneFallbackReason, string> = {
  "reduced-motion": "Reduced Motion Active",
  "webgl-unsupported": "WebGL Unavailable",
  "context-lost": "WebGL Context Lost",
  timeout: "Initialization Timeout",
  error: "Static Fallback Active",
};

/**
 * Accessible borderless static fallback when WebGL is unavailable, context is lost,
 * initialization times out, or an unexpected error occurs.
 */
export function SceneFallback({
  reducedMotion = false,
  reason,
}: SceneFallbackProps) {
  const effectiveReason: SceneFallbackReason =
    reason ?? (reducedMotion ? "reduced-motion" : "webgl-unsupported");

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-background p-6 text-center">
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -top-12 right-12 size-64 rounded-full bg-[#8B5CF6]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute size-72 rounded-full bg-[#22D3EE]/14 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 shadow-[0_0_32px_rgb(139_92_246_/_0.24)]">
          <Box aria-hidden="true" className="size-7 text-secondary" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
          {REASON_LABELS[effectiveReason]}
        </p>
        <p className="mt-2 max-w-xs text-sm text-muted">
          {effectiveReason === "timeout"
            ? "WebGL initialization took too long, so a lightweight static backdrop is shown."
            : "Displaying an accessible static backdrop because WebGL rendering is unavailable."}
        </p>
      </div>
    </div>
  );
}

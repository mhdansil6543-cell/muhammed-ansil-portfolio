"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, type RootState } from "@react-three/fiber";
import { Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { SceneFallbackReason, SceneLifecycleStatus } from "@/types/three";
import { useHeroPointer } from "./character/HeroPointerContext";
import { HeroScene } from "./HeroScene";
import { SceneFallback } from "./SceneFallback";
import { SceneLoader } from "./SceneLoader";

export interface HeroCanvasRendererProps {
  status: SceneLifecycleStatus;
  isPaused: boolean;
  osReducedMotion: boolean;
  onToggleMotion: () => void;
  onRendererReady: () => void;
  onSceneReady: () => void;
  onAnimationReady: () => void;
  onError: (reason: SceneFallbackReason) => void;
}

/**
 * Client-only React Three Fiber Canvas host managing renderer initialization,
 * hero container pointer tracking registration, context loss recovery, and bounded DPR.
 */
export function HeroCanvasRenderer({
  status,
  isPaused,
  osReducedMotion,
  onToggleMotion,
  onRendererReady,
  onSceneReady,
  onAnimationReady,
  onError,
}: HeroCanvasRendererProps) {
  const { registerStageElement } = useHeroPointer();
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const cleanupListenersRef = useRef<(() => void) | null>(null);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    registerStageElement(stageContainerRef.current);
    return () => {
      registerStageElement(null);
      cleanupListenersRef.current?.();
      cleanupListenersRef.current = null;
    };
  }, [registerStageElement]);

  const handleCreated = useCallback(
    (state: RootState) => {
      const canvas = state.gl.domElement;

      if (process.env.NODE_ENV === "development") {
        const gl = state.gl.getContext();
        console.info("[3D:RENDERER_READY]", {
          origin: window.location.origin,
          width: canvas.clientWidth,
          height: canvas.clientHeight,
          dpr: state.viewport.dpr,
          renderer: gl?.getParameter(gl.RENDERER),
          isPaused: isPausedRef.current,
        });
      }

      const onContextLost = (event: Event) => {
        event.preventDefault();
        if (process.env.NODE_ENV === "development") {
          console.warn("[3D:ERROR] WebGL context lost");
        }
        setContextLost(true);
        onError("context-lost");
      };

      const onContextRestored = () => {
        if (process.env.NODE_ENV === "development") {
          console.info("[3D:RENDERER_READY] WebGL context restored");
        }
        setContextLost(false);
        state.invalidate();
      };

      cleanupListenersRef.current?.();
      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onContextRestored);

      cleanupListenersRef.current = () => {
        canvas.removeEventListener("webglcontextlost", onContextLost);
        canvas.removeEventListener("webglcontextrestored", onContextRestored);
      };

      onRendererReady();
      state.invalidate();
    },
    [onError, onRendererReady],
  );

  if (contextLost) {
    return <SceneFallback reason="context-lost" />;
  }

  const isOverlayHidden =
    status === "SCENE_READY" || status === "ANIMATION_READY";

  return (
    <div
      ref={stageContainerRef}
      className="relative h-[22rem] sm:h-[26rem] lg:h-[30rem] w-full overflow-hidden rounded-2xl border border-border bg-[#08090D] shadow-[0_24px_64px_rgb(0_0_0_/_0.55)] touch-pan-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 z-0 size-72 rounded-full bg-[#8B5CF6]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 z-0 size-72 rounded-full bg-[#22D3EE]/12 blur-3xl"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5">
        <Badge variant="primary" mono>
          3D Avatar · Interactive
        </Badge>
        <span className="font-mono text-xs text-muted">
          {isPaused
            ? "Motion Paused"
            : osReducedMotion
              ? "Reduced Motion · Tracking"
              : "Eye & Head Tracking"}
        </span>
      </div>

      {!isOverlayHidden ? (
        <div className="absolute inset-0 z-20">
          <SceneLoader
            status={status}
            className="h-full min-h-0 border-0 shadow-none"
          />
        </div>
      ) : null}

      <div aria-hidden="true" className="relative z-0 h-full w-full">
        <Canvas
          frameloop={isPaused ? "demand" : "always"}
          shadows="percentage"
          dpr={[1, 2]}
          style={{ width: "100%", height: "100%", display: "block" }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
            preserveDrawingBuffer: false,
          }}
          fallback={<SceneFallback reason="webgl-unsupported" />}
          onCreated={handleCreated}
        >
          <HeroScene
            isPaused={isPaused}
            osReducedMotion={osReducedMotion}
            onSceneReady={onSceneReady}
            onAnimationReady={onAnimationReady}
          />
        </Canvas>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 bg-background/75 px-4 py-2 font-mono text-[0.75rem] text-muted backdrop-blur-sm sm:px-5">
        <span className="text-secondary">
          {status === "ANIMATION_READY"
            ? isPaused
              ? "Motion Paused"
              : "Avatar Ready"
            : status}
        </span>

        <button
          type="button"
          onClick={onToggleMotion}
          aria-pressed={isPaused}
          aria-label={isPaused ? "Resume 3D motion" : "Pause 3D motion"}
          title={
            osReducedMotion
              ? "Reduced decorative motion active; pause or resume 3D animation"
              : "Pause or resume 3D character motion"
          }
          className="pointer-events-auto inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-surface/90 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-[#8B5CF6]/65 hover:bg-surface-elevated"
        >
          {isPaused ? (
            <>
              <Play aria-hidden="true" className="size-3.5 text-secondary" />
              <span>Resume Motion</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="size-3.5 text-secondary" />
              <span>Pause Motion</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

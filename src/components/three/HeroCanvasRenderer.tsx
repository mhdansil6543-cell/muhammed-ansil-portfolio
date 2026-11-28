"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, type RootState } from "@react-three/fiber";
import { Pause, Play } from "lucide-react";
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
      className="relative h-full w-full overflow-hidden bg-background touch-pan-y"
    >
      {!isOverlayHidden ? (
        <div className="absolute inset-0 z-20">
          <SceneLoader status={status} className="h-full min-h-0" />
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

      {/* Seamless lower vignette melting torso & dark WebGL stage into hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-background via-background/55 to-transparent"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center md:bottom-6">
        <button
          type="button"
          onClick={onToggleMotion}
          aria-label={isPaused ? "Resume 3D motion" : "Pause 3D motion"}
          title={
            osReducedMotion
              ? "Reduced decorative motion active; pause or resume 3D animation"
              : "Pause or resume 3D character motion"
          }
          className="pointer-events-auto inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border-strong/75 bg-background/70 px-3.5 py-1.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted backdrop-blur-md transition-colors hover:border-secondary/60 hover:text-foreground"
        >
          {isPaused ? (
            <>
              <Play aria-hidden="true" className="size-3 text-secondary" />
              <span>Resume Motion</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="size-3 text-secondary" />
              <span>Pause Motion</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

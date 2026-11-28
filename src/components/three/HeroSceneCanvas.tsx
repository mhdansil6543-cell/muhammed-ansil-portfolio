"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import type { SceneFallbackReason, SceneLifecycleStatus } from "@/types/three";
import type { HeroCanvasRendererProps } from "./HeroCanvasRenderer";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { SceneFallback } from "./SceneFallback";
import { SceneLoader } from "./SceneLoader";

const INIT_TIMEOUT_MS = 20000;

export interface HeroSceneCanvasProps {
  className?: string;
}

/**
 * SSR-safe client orchestrator for the seamless central 3D developer avatar stage.
 */
export function HeroSceneCanvas({ className }: HeroSceneCanvasProps) {
  const osReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const [status, setStatus] = useState<SceneLifecycleStatus>("INITIALIZING");
  const [fallbackReason, setFallbackReason] =
    useState<SceneFallbackReason | null>(null);
  const [Renderer, setRenderer] =
    useState<ComponentType<HeroCanvasRendererProps> | null>(null);

  const isResolvedRef = useRef(false);

  useEffect(() => {
    if (webglSupported !== true) {
      return;
    }

    let cancelled = false;

    if (process.env.NODE_ENV === "development") {
      console.info("[3D:INIT]", {
        origin: window.location.origin,
        webglSupported,
        osReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches,
        autoStart: true,
      });
    }

    const timeoutId = window.setTimeout(() => {
      if (cancelled || isResolvedRef.current) {
        return;
      }
      if (process.env.NODE_ENV === "development") {
        console.error(
          "[3D:TIMEOUT] WebGL initialization timed out; switching to static fallback.",
        );
      }
      setFallbackReason("timeout");
      setStatus("ERROR");
    }, INIT_TIMEOUT_MS);

    import("./HeroCanvasRenderer")
      .then((mod) => {
        if (cancelled) {
          return;
        }
        setRenderer(() => mod.HeroCanvasRenderer);
      })
      .catch((error) => {
        if (cancelled) {
          return;
        }
        if (process.env.NODE_ENV === "development") {
          console.error("[3D:ERROR] Failed to import HeroCanvasRenderer:", error);
        }
        setFallbackReason("error");
        setStatus("ERROR");
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [webglSupported]);

  const handleRendererReady = useCallback(() => {
    setStatus((current) =>
      current === "INITIALIZING" ? "RENDERER_READY" : current,
    );
  }, []);

  const handleSceneReady = useCallback(() => {
    isResolvedRef.current = true;
    setStatus((current) =>
      current === "ANIMATION_READY" ? current : "SCENE_READY",
    );
  }, []);

  const handleAnimationReady = useCallback(() => {
    isResolvedRef.current = true;
    setStatus("ANIMATION_READY");
  }, []);

  const handleError = useCallback((reason: SceneFallbackReason) => {
    isResolvedRef.current = true;
    setFallbackReason(reason);
    setStatus("ERROR");
  }, []);

  const handleToggleMotion = useCallback(() => {
    setIsMotionPaused((prev) => !prev);
  }, []);

  const stageClassName = cn("h-full w-full", className);

  if (webglSupported === null) {
    return (
      <div className={stageClassName}>
        <SceneLoader status="INITIALIZING" />
      </div>
    );
  }

  if (webglSupported === false) {
    return (
      <div className={stageClassName}>
        <SceneFallback reason="webgl-unsupported" />
      </div>
    );
  }

  if (status === "ERROR") {
    return (
      <div className={stageClassName}>
        <SceneFallback reason={fallbackReason ?? "error"} />
      </div>
    );
  }

  if (!Renderer) {
    return (
      <div className={stageClassName}>
        <SceneLoader status={status} />
      </div>
    );
  }

  return (
    <div className={stageClassName}>
      <SceneErrorBoundary fallback={<SceneFallback reason="error" />}>
        <Renderer
          status={status}
          isPaused={isMotionPaused}
          osReducedMotion={osReducedMotion}
          onToggleMotion={handleToggleMotion}
          onRendererReady={handleRendererReady}
          onSceneReady={handleSceneReady}
          onAnimationReady={handleAnimationReady}
          onError={handleError}
        />
      </SceneErrorBoundary>
    </div>
  );
}

"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, type RootState } from "@react-three/fiber";
import { Badge } from "@/components/ui/Badge";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { HeroScene } from "./HeroScene";
import { SceneFallback } from "./SceneFallback";
import { SceneLoader } from "./SceneLoader";

/**
 * Client-only React Three Fiber Canvas host managing WebGL capability detection,
 * context loss recovery, responsive sizing, and bounded DPR.
 */
export function HeroCanvasRenderer() {
  const webglSupported = useWebGLSupport();
  const [contextLost, setContextLost] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const cleanupListenersRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupListenersRef.current?.();
      cleanupListenersRef.current = null;
    };
  }, []);

  const handleCreated = useCallback((state: RootState) => {
    const canvas = state.gl.domElement;

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };

    const onContextRestored = () => {
      setContextLost(false);
    };

    cleanupListenersRef.current?.();
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    cleanupListenersRef.current = () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
    };

    setIsSceneReady(true);
  }, []);

  if (!webglSupported) {
    return <SceneFallback reason="webgl-unsupported" />;
  }

  if (contextLost) {
    return <SceneFallback reason="context-lost" />;
  }

  return (
    <div className="relative h-[22rem] sm:h-[26rem] lg:h-[30rem] w-full overflow-hidden rounded-2xl border border-border bg-background shadow-[0_24px_64px_rgb(0_0_0_/_0.55)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4 sm:p-5">
        <Badge variant="primary" mono>
          3D Stage · Module 2.1
        </Badge>
        <span className="font-mono text-xs text-muted">
          WebGL · Interactive Canvas
        </span>
      </div>

      {!isSceneReady ? (
        <div className="absolute inset-0 z-20">
          <SceneLoader
            label="Mounting WebGL Canvas"
            className="h-full min-h-0 border-0 shadow-none"
          />
        </div>
      ) : null}

      <div aria-hidden="true" className="h-full w-full">
        <Canvas
          shadows="soft"
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            preserveDrawingBuffer: false,
          }}
          fallback={<SceneFallback reason="webgl-unsupported" />}
          onCreated={handleCreated}
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-2 border-t border-border/70 bg-background/70 px-4 py-2.5 font-mono text-[0.75rem] text-muted backdrop-blur-sm sm:px-5">
        <span>three · @react-three/fiber</span>
        <span className="text-secondary">
          {isSceneReady ? "Scene Ready" : "Loading"}
        </span>
      </div>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { SceneFallback } from "./SceneFallback";
import { SceneLoader } from "./SceneLoader";

const DynamicHeroCanvasRenderer = dynamic(
  () =>
    import("./HeroCanvasRenderer").then((mod) => mod.HeroCanvasRenderer),
  {
    ssr: false,
    loading: () => <SceneLoader />,
  },
);

/**
 * SSR-safe client boundary for the Hero 3D scene.
 * Renders a static fallback for reduced-motion users and dynamically loads
 * the WebGL canvas inside an ErrorBoundary for full-motion browsers.
 */
export function HeroSceneCanvas() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className="w-full">
        <SceneFallback reducedMotion reason="reduced-motion" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <SceneErrorBoundary fallback={<SceneFallback reason="error" />}>
        <DynamicHeroCanvasRenderer />
      </SceneErrorBoundary>
    </div>
  );
}

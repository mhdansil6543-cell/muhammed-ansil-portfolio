"use client";

import { Suspense, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { COLORS } from "@/styles/tokens";
import { CharacterController } from "./character/CharacterController";
import { BackgroundGlow, FloatingOrb } from "./effects";
import { SceneCamera } from "./SceneCamera";
import { SceneEnvironment } from "./SceneEnvironment";
import { SceneLighting } from "./SceneLighting";

export interface HeroSceneProps {
  isPaused: boolean;
  osReducedMotion: boolean;
  onSceneReady?: () => void;
  onAnimationReady?: () => void;
}

/**
 * Root 3D scene graph assembling seamless backdrop, atmospheric cyan/purple glow,
 * upper-right floating orb, studio portrait lighting, and interactive developer character.
 */
export function HeroScene({
  isPaused,
  osReducedMotion,
  onSceneReady,
  onAnimationReady,
}: HeroSceneProps) {
  const invalidate = useThree((state) => state.invalidate);
  const canvasWidth = useThree((state) => state.size.width);
  const isNarrowViewport = canvasWidth > 0 && canvasWidth < 640;

  useEffect(() => {
    invalidate();
  }, [invalidate, isPaused]);

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 3.6, 9.5]} />
      <SceneCamera />
      <SceneLighting />
      <SceneEnvironment />
      <BackgroundGlow isNarrowViewport={isNarrowViewport} />
      <FloatingOrb
        isPaused={isPaused}
        osReducedMotion={osReducedMotion}
        isNarrowViewport={isNarrowViewport}
      />
      <Suspense fallback={null}>
        <CharacterController
          isPaused={isPaused}
          osReducedMotion={osReducedMotion}
          onSceneReady={onSceneReady}
          onAnimationReady={onAnimationReady}
        />
      </Suspense>
    </>
  );
}

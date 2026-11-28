"use client";

import { Suspense, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { COLORS } from "@/styles/tokens";
import { CharacterController } from "./character/CharacterController";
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
 * Root 3D scene graph assembling background, depth fog, portrait camera,
 * studio lighting, baked procedural environment, and the interactive 3D developer character.
 */
export function HeroScene({
  isPaused,
  osReducedMotion,
  onSceneReady,
  onAnimationReady,
}: HeroSceneProps) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    invalidate();
  }, [invalidate, isPaused]);

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 3.2, 8.5]} />
      <SceneCamera />
      <SceneLighting />
      <SceneEnvironment />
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

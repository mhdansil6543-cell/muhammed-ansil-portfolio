"use client";

import { useThree } from "@react-three/fiber";
import { CharacterAnimator } from "./CharacterAnimator";
import { CharacterModel } from "./CharacterModel";
import { useHeroPointer } from "./HeroPointerContext";

export interface CharacterControllerProps {
  isPaused: boolean;
  osReducedMotion: boolean;
  onSceneReady?: () => void;
  onAnimationReady?: () => void;
}

/**
 * Orchestrates responsive character framing, hero pointer tracking,
 * and coordinated skeletal + facial animation inside the Three.js scene.
 */
export function CharacterController({
  isPaused,
  osReducedMotion,
  onSceneReady,
  onAnimationReady,
}: CharacterControllerProps) {
  const { pointerRef } = useHeroPointer();
  const canvasWidth = useThree((state) => state.size.width);

  const isMobileSimplified = canvasWidth > 0 && canvasWidth < 640;
  let characterScale = 1;
  let characterOffsetX = 0.055;

  if (canvasWidth > 0 && canvasWidth < 640) {
    characterScale = 0.94;
    characterOffsetX = 0.045;
  } else if (canvasWidth >= 640 && canvasWidth < 1024) {
    characterScale = 0.88;
    characterOffsetX = 0.045;
  } else if (canvasWidth >= 1024 && canvasWidth < 1366) {
    characterScale = 0.94;
    characterOffsetX = 0.05;
  }

  return (
    <group position={[characterOffsetX, 0, 0]} scale={characterScale}>
      <CharacterModel onSceneReady={onSceneReady}>
        {(rig, idleClips) => (
          <CharacterAnimator
            rig={rig}
            idleClips={idleClips}
            pointerRef={pointerRef}
            isPaused={isPaused}
            osReducedMotion={osReducedMotion}
            isMobileSimplified={isMobileSimplified}
            onAnimationReady={onAnimationReady}
          />
        )}
      </CharacterModel>
    </group>
  );
}

"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CharacterAnimator } from "./CharacterAnimator";
import { CharacterModel } from "./CharacterModel";
import { useHeroPointer } from "./HeroPointerContext";

export interface CharacterControllerProps {
  osReducedMotion: boolean;
  onSceneReady?: () => void;
  onAnimationReady?: () => void;
}

/**
 * Orchestrates responsive character framing, scroll-driven hero depth response,
 * pointer tracking, and automatic skeletal + facial animation inside Three.js.
 */
export function CharacterController({
  osReducedMotion,
  onSceneReady,
  onAnimationReady,
}: CharacterControllerProps) {
  const { pointerRef } = useHeroPointer();
  const canvasWidth = useThree((state) => state.size.width);
  const groupRef = useRef<THREE.Group>(null);
  const smoothScrollRef = useRef(0);

  const isMobileSimplified = canvasWidth > 0 && canvasWidth < 640;
  let baseScale = 1;
  let characterOffsetX = 0.055;

  if (canvasWidth > 0 && canvasWidth < 640) {
    baseScale = 0.94;
    characterOffsetX = 0.045;
  } else if (canvasWidth >= 640 && canvasWidth < 1024) {
    baseScale = 0.88;
    characterOffsetX = 0.045;
  } else if (canvasWidth >= 1024 && canvasWidth < 1366) {
    baseScale = 0.94;
    characterOffsetX = 0.05;
  }

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || typeof window === "undefined") {
      return;
    }

    if (osReducedMotion) {
      smoothScrollRef.current = 0;
      group.position.set(characterOffsetX, 0, 0);
      group.scale.setScalar(baseScale);
      return;
    }

    const viewportH = Math.max(window.innerHeight, 1);
    const rawProgress = Math.min(1, Math.max(0, window.scrollY / viewportH));
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      rawProgress,
      7,
      Math.min(delta, 0.05),
    );

    const scrollScale = baseScale * (1 - smoothScrollRef.current * 0.06);
    const scrollYOffset = -smoothScrollRef.current * 0.045;
    group.position.set(characterOffsetX, scrollYOffset, 0);
    group.scale.setScalar(scrollScale);
  });

  return (
    <group ref={groupRef} position={[characterOffsetX, 0, 0]} scale={baseScale}>
      <CharacterModel onSceneReady={onSceneReady}>
        {(rig, idleClips) => (
          <CharacterAnimator
            rig={rig}
            idleClips={idleClips}
            pointerRef={pointerRef}
            osReducedMotion={osReducedMotion}
            isMobileSimplified={isMobileSimplified}
            onAnimationReady={onAnimationReady}
          />
        )}
      </CharacterModel>
    </group>
  );
}

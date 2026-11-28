"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CharacterPointerState, CharacterRig } from "@/types/three";
import { useCharacterIdle } from "./CharacterIdle";
import { useEyeTracker } from "./EyeTracker";
import { useHeadTracker } from "./HeadTracker";

export interface CharacterAnimatorProps {
  rig: CharacterRig;
  idleClips: THREE.AnimationClip[];
  pointerRef: React.RefObject<CharacterPointerState>;
  isPaused: boolean;
  osReducedMotion: boolean;
  isMobileSimplified: boolean;
  onAnimationReady?: () => void;
}

/**
 * Coordinates idle animation, head tracking, and eye tracking in deterministic sequence
 * within a single `useFrame` loop with zero per-frame React state updates.
 */
export function CharacterAnimator({
  rig,
  idleClips,
  pointerRef,
  isPaused,
  osReducedMotion,
  isMobileSimplified,
  onAnimationReady,
}: CharacterAnimatorProps) {
  const { updateIdle } = useCharacterIdle(rig, idleClips, osReducedMotion);
  const { updateHead } = useHeadTracker();
  const { updateEyes } = useEyeTracker();

  const headWorldPos = useRef(new THREE.Vector3());
  const targetWorldPos = useRef(new THREE.Vector3());
  const hasNotifiedFrameRef = useRef(false);

  useEffect(() => {
    hasNotifiedFrameRef.current = false;
  }, [rig]);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    // 1. Evaluate base idle breathing, blinking, and facial micro-expressions first.
    updateIdle(
      rig,
      safeDelta,
      state.clock.elapsedTime,
      isPaused,
      isMobileSimplified,
      osReducedMotion,
    );

    // 2. Compute the 3D cursor gaze target relative to the character's current head height.
    if (rig.bones.head) {
      rig.bones.head.getWorldPosition(headWorldPos.current);
    } else {
      headWorldPos.current.set(0, 1.48, 0);
    }

    const pointer = pointerRef.current;
    if (pointer.active && !isPaused) {
      targetWorldPos.current.set(
        headWorldPos.current.x + pointer.x * 0.95,
        headWorldPos.current.y + pointer.y * 0.65 + 0.04,
        headWorldPos.current.z + 1.55,
      );
    } else {
      targetWorldPos.current.set(
        headWorldPos.current.x,
        headWorldPos.current.y + 0.04,
        headWorldPos.current.z + 1.65,
      );
    }

    // 3. Apply head tracking, then independent eye tracking on top of the updated head pose.
    updateHead(
      rig,
      targetWorldPos.current,
      safeDelta,
      isPaused,
      isMobileSimplified,
    );
    updateEyes(rig, targetWorldPos.current, safeDelta, isPaused);

    if (!hasNotifiedFrameRef.current) {
      hasNotifiedFrameRef.current = true;
      if (process.env.NODE_ENV === "development") {
        console.info("[3D:ANIMATION_READY]", {
          mode: isPaused
            ? "demand (paused)"
            : osReducedMotion
              ? "always (reduced-motion gentle automatic)"
              : isMobileSimplified
                ? "always (mobile optimized)"
                : "always (desktop automatic)",
          eyeTrackingSupported: Boolean(
            rig.bones.leftEye && rig.bones.rightEye,
          ),
          headTrackingSupported: Boolean(rig.bones.head),
          morphTargetCount: rig.summary.morphNames.length,
        });
      }
      onAnimationReady?.();
    }
  });

  return null;
}

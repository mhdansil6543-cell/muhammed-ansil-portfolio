"use client";

import { useCallback, useEffect, useRef } from "react";
import * as THREE from "three";
import type { CharacterRig } from "@/types/three";
import {
  AVATAR_MORPH_NAMES,
  IDLE_CLIP_NAME,
  setMorphTargetWeight,
} from "./characterRig";

const BLINK_DURATION_SEC = 0.16;

/**
 * Manages Mixamo skeletal idle breathing, subtle shoulder/chest breath overlay,
 * gentle vertical float, natural eye blinking, and subtle facial micro-expressions.
 */
export function useCharacterIdle(
  rig: CharacterRig | null,
  idleClips: THREE.AnimationClip[],
  osReducedMotion = false,
) {
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionRef = useRef<THREE.AnimationAction | null>(null);
  const frame0PoseRef = useRef<
    Map<THREE.Object3D, { pos: THREE.Vector3; quat: THREE.Quaternion }>
  >(new Map());
  const blinkTimerRef = useRef(1.6);
  const blinkProgressRef = useRef(-1);
  const breathEulerRef = useRef(new THREE.Euler(0, 0, 0, "XYZ"));
  const breathQuatRef = useRef(new THREE.Quaternion());

  useEffect(() => {
    if (!rig || idleClips.length === 0) {
      return;
    }

    const mixer = new THREE.AnimationMixer(rig.root);
    const clip =
      idleClips.find((c) => c.name === IDLE_CLIP_NAME) ?? idleClips[0];
    const snapshot = new Map<
      THREE.Object3D,
      { pos: THREE.Vector3; quat: THREE.Quaternion }
    >();

    if (clip) {
      const action = mixer.clipAction(clip);
      action.timeScale = 0.72;
      action.play();
      // Apply frame 0 immediately so paused/static mode renders natural posture, not T-pose.
      mixer.update(0);
      actionRef.current = action;
    }

    rig.root.traverse((obj) => {
      snapshot.set(obj, {
        pos: obj.position.clone(),
        quat: obj.quaternion.clone(),
      });
    });

    frame0PoseRef.current = snapshot;
    mixerRef.current = mixer;

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(rig.root);
      frame0PoseRef.current.clear();
      actionRef.current = null;
      mixerRef.current = null;
    };
  }, [idleClips, rig]);

  useEffect(() => {
    if (actionRef.current) {
      actionRef.current.timeScale = osReducedMotion ? 0.45 : 0.72;
    }
  }, [osReducedMotion]);

  const updateIdle = useCallback(
    (
      activeRig: CharacterRig,
      delta: number,
      elapsedTime: number,
      simplified = false,
      reducedMotion = false,
    ) => {
      const mixer = mixerRef.current;

      if (reducedMotion) {
        for (const [obj, transform] of frame0PoseRef.current.entries()) {
          obj.position.copy(transform.pos);
          obj.quaternion.copy(transform.quat);
        }
        if (mixer) {
          mixer.setTime(0);
        }
        activeRig.root.position.y = 0;
        // Preserve gentle blinking even in reduced-motion stable pose so face feels alive without continuous sway
        let blinkWeight = 0;
        if (blinkProgressRef.current >= 0) {
          blinkProgressRef.current += delta;
          const progress = blinkProgressRef.current / BLINK_DURATION_SEC;
          if (progress >= 1) {
            blinkProgressRef.current = -1;
            blinkTimerRef.current = 3.2 + Math.random() * 3.0;
            blinkWeight = 0;
          } else {
            blinkWeight = Math.sin(progress * Math.PI);
          }
        } else {
          blinkTimerRef.current -= delta;
          if (blinkTimerRef.current <= 0) {
            blinkProgressRef.current = 0;
          }
        }
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.eyeBlinkLeft, blinkWeight);
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.eyeBlinkRight, blinkWeight);
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.eyeSquintLeft, blinkWeight * 0.2);
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.eyeSquintRight, blinkWeight * 0.2);
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.mouthSmileLeft, 0.14);
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.mouthSmileRight, 0.14);
        setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.browInnerUp, 0.04);
        return;
      }

      if (mixer) {
        mixer.update(delta);
      }

      const floatAmplitude = simplified ? 0.005 : 0.01;
      activeRig.root.position.y = Math.sin(elapsedTime * 1.15) * floatAmplitude;

      // Subtle breathing expansion on Spine2 and shoulders layered atop idle clip
      const breathWave = Math.sin(elapsedTime * 1.45);
      if (activeRig.bones.spine2) {
        breathEulerRef.current.set(breathWave * 0.014, 0, 0, "XYZ");
        breathQuatRef.current.setFromEuler(breathEulerRef.current);
        activeRig.bones.spine2.quaternion.multiply(breathQuatRef.current);
      }

      if (!simplified) {
        if (activeRig.bones.leftShoulder) {
          breathEulerRef.current.set(0, 0, breathWave * 0.012, "XYZ");
          breathQuatRef.current.setFromEuler(breathEulerRef.current);
          activeRig.bones.leftShoulder.quaternion.multiply(breathQuatRef.current);
        }
        if (activeRig.bones.rightShoulder) {
          breathEulerRef.current.set(0, 0, -breathWave * 0.012, "XYZ");
          breathQuatRef.current.setFromEuler(breathEulerRef.current);
          activeRig.bones.rightShoulder.quaternion.multiply(breathQuatRef.current);
        }
      }

      // Natural blinking cadence
      let blinkWeight = 0;
      if (blinkProgressRef.current >= 0) {
        blinkProgressRef.current += delta;
        const progress = blinkProgressRef.current / BLINK_DURATION_SEC;
        if (progress >= 1) {
          blinkProgressRef.current = -1;
          blinkTimerRef.current = 2.8 + Math.random() * 3.0;
          blinkWeight = 0;
        } else {
          blinkWeight = Math.sin(progress * Math.PI);
        }
      } else {
        blinkTimerRef.current -= delta;
        if (blinkTimerRef.current <= 0) {
          blinkProgressRef.current = 0;
        }
      }

      setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.eyeBlinkLeft, blinkWeight);
      setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.eyeBlinkRight, blinkWeight);
      setMorphTargetWeight(
        activeRig,
        AVATAR_MORPH_NAMES.eyeSquintLeft,
        blinkWeight * 0.22,
      );
      setMorphTargetWeight(
        activeRig,
        AVATAR_MORPH_NAMES.eyeSquintRight,
        blinkWeight * 0.22,
      );

      // Gentle friendly developer micro-expression
      const subtleTransitions = !simplified && !reducedMotion;
      const smile = 0.14 + (subtleTransitions ? Math.sin(elapsedTime * 0.65) * 0.035 : 0);
      const brow = subtleTransitions ? 0.05 + Math.sin(elapsedTime * 0.45) * 0.03 : 0.04;
      setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.mouthSmileLeft, smile);
      setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.mouthSmileRight, smile);
      setMorphTargetWeight(activeRig, AVATAR_MORPH_NAMES.browInnerUp, brow);
    },
    [],
  );

  return { updateIdle };
}

"use client";

import { useCallback, useRef } from "react";
import * as THREE from "three";
import type { CharacterRig } from "@/types/three";

const HEAD_MAX_YAW = 0.28; // ~16 deg natural neck + head turn
const HEAD_MAX_PITCH = 0.18; // ~10.3 deg natural nod
const HEAD_DAMP_SPEED = 4.6; // Deliberately slower than EyeTracker (15)
const NEUTRAL_HEAD_YAW_OFFSET = 0.095; // Counters Mixamo frame-0 slight leftward turn
const NEUTRAL_EYE_LEVEL_LIFT = -0.14; // Counters Mixamo frame-0 slight downward chin tilt

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function damp(current: number, target: number, lambda: number, delta: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * delta));
}

/**
 * Smoothly rotates Neck (35%) and Head (65%) bones toward the 3D cursor target
 * layered cleanly after the idle AnimationMixer update, never rotating the full body.
 */
export function useHeadTracker() {
  const currentAnglesRef = useRef({
    yaw: NEUTRAL_HEAD_YAW_OFFSET,
    pitch: NEUTRAL_EYE_LEVEL_LIFT,
  });

  const headWorldPos = useRef(new THREE.Vector3());
  const dirVec = useRef(new THREE.Vector3());
  const deltaEuler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const deltaQuat = useRef(new THREE.Quaternion());

  const updateHead = useCallback(
    (
      rig: CharacterRig,
      targetWorldPos: THREE.Vector3,
      delta: number,
      isPaused: boolean,
      simplified = false,
    ) => {
      const { head, neck } = rig.bones;
      if (!head) {
        return;
      }

      if (isPaused) {
        currentAnglesRef.current.yaw = NEUTRAL_HEAD_YAW_OFFSET;
        currentAnglesRef.current.pitch = NEUTRAL_EYE_LEVEL_LIFT;
        if (neck) {
          deltaEuler.current.set(
            NEUTRAL_EYE_LEVEL_LIFT * 0.35,
            NEUTRAL_HEAD_YAW_OFFSET * 0.35,
            0,
            "YXZ",
          );
          deltaQuat.current.setFromEuler(deltaEuler.current);
          neck.quaternion.premultiply(deltaQuat.current);
        }
        deltaEuler.current.set(
          NEUTRAL_EYE_LEVEL_LIFT * 0.65,
          NEUTRAL_HEAD_YAW_OFFSET * 0.65,
          0,
          "YXZ",
        );
        deltaQuat.current.setFromEuler(deltaEuler.current);
        head.quaternion.multiply(deltaQuat.current);
        return;
      }

      head.getWorldPosition(headWorldPos.current);
      dirVec.current.subVectors(targetWorldPos, headWorldPos.current);
      const horizontalDist = Math.hypot(dirVec.current.x, dirVec.current.z) || 0.0001;

      const scale = simplified ? 0.55 : 1;
      const targetYaw =
        clamp(
          Math.atan2(dirVec.current.x, dirVec.current.z),
          -HEAD_MAX_YAW,
          HEAD_MAX_YAW,
        ) *
          scale +
        NEUTRAL_HEAD_YAW_OFFSET;
      const targetPitch =
        clamp(
          -Math.atan2(dirVec.current.y, horizontalDist),
          -HEAD_MAX_PITCH,
          HEAD_MAX_PITCH,
        ) *
          scale +
        NEUTRAL_EYE_LEVEL_LIFT;

      currentAnglesRef.current.yaw = damp(
        currentAnglesRef.current.yaw,
        targetYaw,
        HEAD_DAMP_SPEED,
        delta,
      );
      currentAnglesRef.current.pitch = damp(
        currentAnglesRef.current.pitch,
        targetPitch,
        HEAD_DAMP_SPEED,
        delta,
      );

      if (neck) {
        deltaEuler.current.set(
          currentAnglesRef.current.pitch * 0.35,
          currentAnglesRef.current.yaw * 0.35,
          0,
          "YXZ",
        );
        deltaQuat.current.setFromEuler(deltaEuler.current);
        neck.quaternion.premultiply(deltaQuat.current);
      }

      deltaEuler.current.set(
        currentAnglesRef.current.pitch * 0.65,
        currentAnglesRef.current.yaw * 0.65,
        0,
        "YXZ",
      );
      deltaQuat.current.setFromEuler(deltaEuler.current);
      head.quaternion.multiply(deltaQuat.current);
    },
    [],
  );

  return { updateHead };
}

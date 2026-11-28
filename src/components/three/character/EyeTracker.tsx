"use client";

import { useCallback, useRef } from "react";
import * as THREE from "three";
import type { CharacterRig } from "@/types/three";
import { AVATAR_MORPH_NAMES, setMorphTargetWeight } from "./characterRig";

const EYE_MAX_YAW = 0.36; // ~20.6 deg horizontal limit
const EYE_MAX_PITCH = 0.22; // ~12.6 deg vertical limit
const EYE_DAMP_SPEED = 15; // Eyes track noticeably faster than the head

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function damp(current: number, target: number, lambda: number, delta: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * delta));
}

/**
 * Computes and applies independent damped LeftEye & RightEye rotations toward a 3D target point,
 * plus subtle eyelid gaze morph targets without allocating objects per frame.
 */
export function useEyeTracker() {
  const leftAnglesRef = useRef({ yaw: 0, pitch: 0 });
  const rightAnglesRef = useRef({ yaw: 0, pitch: 0 });

  const localTargetVec = useRef(new THREE.Vector3());
  const dirVec = useRef(new THREE.Vector3());
  const deltaEuler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const deltaQuat = useRef(new THREE.Quaternion());

  const updateEyes = useCallback(
    (
      rig: CharacterRig,
      targetWorldPos: THREE.Vector3,
      delta: number,
      isPaused: boolean,
    ) => {
      const { head, leftEye, rightEye } = rig.bones;
      const { leftEye: restLeft, rightEye: restRight } = rig.restQuaternions;

      if (!head || !leftEye || !rightEye || !restLeft || !restRight) {
        return;
      }

      if (isPaused) {
        leftAnglesRef.current.yaw = 0;
        leftAnglesRef.current.pitch = 0;
        rightAnglesRef.current.yaw = 0;
        rightAnglesRef.current.pitch = 0;

        leftEye.quaternion.copy(restLeft);
        rightEye.quaternion.copy(restRight);

        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookUpLeft, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookUpRight, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookDownLeft, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookDownRight, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookInLeft, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookOutLeft, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookInRight, 0);
        setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookOutRight, 0);
        return;
      }

      // Sync Head world matrix after HeadTracker updates so worldToLocal reflects current head pose.
      head.updateWorldMatrix(true, false);

      const computeEyeTarget = (eyeBone: THREE.Object3D) => {
        localTargetVec.current.copy(targetWorldPos);
        head.worldToLocal(localTargetVec.current);

        dirVec.current.subVectors(localTargetVec.current, eyeBone.position);
        const horizontalDist = Math.hypot(dirVec.current.x, dirVec.current.z) || 0.0001;

        const targetYaw = clamp(
          Math.atan2(dirVec.current.x, dirVec.current.z),
          -EYE_MAX_YAW,
          EYE_MAX_YAW,
        );
        const targetPitch = clamp(
          -Math.atan2(dirVec.current.y, horizontalDist),
          -EYE_MAX_PITCH,
          EYE_MAX_PITCH,
        );

        return { targetYaw, targetPitch };
      };

      const leftTarget = computeEyeTarget(leftEye);
      const rightTarget = computeEyeTarget(rightEye);

      leftAnglesRef.current.yaw = damp(
        leftAnglesRef.current.yaw,
        leftTarget.targetYaw,
        EYE_DAMP_SPEED,
        delta,
      );
      leftAnglesRef.current.pitch = damp(
        leftAnglesRef.current.pitch,
        leftTarget.targetPitch,
        EYE_DAMP_SPEED,
        delta,
      );

      rightAnglesRef.current.yaw = damp(
        rightAnglesRef.current.yaw,
        rightTarget.targetYaw,
        EYE_DAMP_SPEED,
        delta,
      );
      rightAnglesRef.current.pitch = damp(
        rightAnglesRef.current.pitch,
        rightTarget.targetPitch,
        EYE_DAMP_SPEED,
        delta,
      );

      deltaEuler.current.set(
        leftAnglesRef.current.pitch,
        leftAnglesRef.current.yaw,
        0,
        "YXZ",
      );
      deltaQuat.current.setFromEuler(deltaEuler.current);
      leftEye.quaternion.copy(deltaQuat.current).multiply(restLeft);

      deltaEuler.current.set(
        rightAnglesRef.current.pitch,
        rightAnglesRef.current.yaw,
        0,
        "YXZ",
      );
      deltaQuat.current.setFromEuler(deltaEuler.current);
      rightEye.quaternion.copy(deltaQuat.current).multiply(restRight);

      // Subtle vertical and horizontal eyelid morph follow matching real eyeball direction
      const avgPitch =
        (leftAnglesRef.current.pitch + rightAnglesRef.current.pitch) * 0.5;
      const avgYaw =
        (leftAnglesRef.current.yaw + rightAnglesRef.current.yaw) * 0.5;
      const lookUp = clamp(-avgPitch / EYE_MAX_PITCH, 0, 1) * 0.35;
      const lookDown = clamp(avgPitch / EYE_MAX_PITCH, 0, 1) * 0.35;
      const lookViewerRight = clamp(avgYaw / EYE_MAX_YAW, 0, 1) * 0.32;
      const lookViewerLeft = clamp(-avgYaw / EYE_MAX_YAW, 0, 1) * 0.32;

      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookUpLeft, lookUp);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookUpRight, lookUp);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookDownLeft, lookDown);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookDownRight, lookDown);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookOutLeft, lookViewerRight);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookInRight, lookViewerRight);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookInLeft, lookViewerLeft);
      setMorphTargetWeight(rig, AVATAR_MORPH_NAMES.eyeLookOutRight, lookViewerLeft);
    },
    [],
  );

  return { updateEyes };
}

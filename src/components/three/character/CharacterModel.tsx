"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import type * as THREE from "three";
import { clone as cloneSkeleton } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { CharacterRig } from "@/types/three";
import {
  AVATAR_MODEL_PATH,
  extractCharacterRig,
  IDLE_ANIMATION_PATH,
} from "./characterRig";

export interface CharacterModelProps {
  onSceneReady?: () => void;
  children?: (rig: CharacterRig, idleClips: THREE.AnimationClip[]) => ReactNode;
}

/**
 * Loads and clones the GLB developer avatar and Mixamo idle animation clip,
 * inspects the skeleton/morph targets, and passes the ready rig synchronously to children
 * so frame 0 of the idle pose applies on mount without a T-pose flash.
 */
export function CharacterModel({ onSceneReady, children }: CharacterModelProps) {
  const avatarGltf = useGLTF(AVATAR_MODEL_PATH, false, false);
  const idleGltf = useGLTF(IDLE_ANIMATION_PATH, false, false);

  const rig = useMemo(() => {
    const clonedScene = cloneSkeleton(avatarGltf.scene);
    return extractCharacterRig(clonedScene);
  }, [avatarGltf.scene]);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.info("[3D:CHARACTER_INSPECT]", {
        model: AVATAR_MODEL_PATH,
        bonesCount: rig.summary.boneNames.length,
        headBone: Boolean(rig.bones.head),
        leftEyeBone: Boolean(rig.bones.leftEye),
        rightEyeBone: Boolean(rig.bones.rightEye),
        morphTargetsCount: rig.summary.morphNames.length,
        idleClips: idleGltf.animations.map((a) => a.name),
      });
    }

    onSceneReady?.();
  }, [idleGltf.animations, onSceneReady, rig]);

  return (
    <>
      <primitive object={rig.root} dispose={null} />
      {children ? children(rig, idleGltf.animations) : null}
    </>
  );
}

useGLTF.preload(AVATAR_MODEL_PATH, false, false);
useGLTF.preload(IDLE_ANIMATION_PATH, false, false);

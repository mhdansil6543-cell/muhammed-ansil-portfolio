import * as THREE from "three";
import type { CharacterRig, MorphMeshTarget } from "@/types/three";

export const AVATAR_MODEL_PATH = "/models/developer-avatar.glb";
export const IDLE_ANIMATION_PATH = "/models/developer-idle.glb";
export const IDLE_CLIP_NAME = "Armature|mixamo.com|Layer0.001";

/**
 * Verified bone names inspected directly from `developer-avatar.glb`.
 */
export const AVATAR_BONE_NAMES = {
  hips: "Hips",
  spine: "Spine",
  spine1: "Spine1",
  spine2: "Spine2",
  neck: "Neck",
  head: "Head",
  leftEye: "LeftEye",
  rightEye: "RightEye",
  leftShoulder: "LeftShoulder",
  rightShoulder: "RightShoulder",
} as const;

/**
 * Verified facial morph target keys inspected on `Wolf3D_Head`, `EyeLeft`, and `EyeRight`.
 */
export const AVATAR_MORPH_NAMES = {
  eyeBlinkLeft: "eyeBlinkLeft",
  eyeBlinkRight: "eyeBlinkRight",
  eyesClosed: "eyesClosed",
  eyeSquintLeft: "eyeSquintLeft",
  eyeSquintRight: "eyeSquintRight",
  eyeLookUpLeft: "eyeLookUpLeft",
  eyeLookUpRight: "eyeLookUpRight",
  eyeLookDownLeft: "eyeLookDownLeft",
  eyeLookDownRight: "eyeLookDownRight",
  eyeLookInLeft: "eyeLookInLeft",
  eyeLookOutLeft: "eyeLookOutLeft",
  eyeLookInRight: "eyeLookInRight",
  eyeLookOutRight: "eyeLookOutRight",
  mouthSmileLeft: "mouthSmileLeft",
  mouthSmileRight: "mouthSmileRight",
  browInnerUp: "browInnerUp",
} as const;

/**
 * Inspects a cloned GLTF character scene, optimizes material/shadow settings,
 * maps verified bones and morph targets, and records rest quaternions.
 */
export function extractCharacterRig(root: THREE.Object3D): CharacterRig {
  const boneNames = new Set<string>();
  const morphNames = new Set<string>();
  const morphMeshes: MorphMeshTarget[] = [];

  root.traverse((obj) => {
    if ((obj as THREE.Bone).isBone || obj.type === "Bone") {
      boneNames.add(obj.name);
    }

    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;

      const materials = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];

      for (const material of materials) {
        if (material && "envMapIntensity" in material) {
          const stdMat = material as THREE.MeshStandardMaterial;
          stdMat.envMapIntensity = 0.9;
          if (stdMat.map) {
            stdMat.map.anisotropy = 4;
          }
        }
      }
    }

    if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
      const skinned = obj as THREE.SkinnedMesh;
      if (skinned.morphTargetDictionary && skinned.morphTargetInfluences) {
        Object.keys(skinned.morphTargetDictionary).forEach((name) =>
          morphNames.add(name),
        );
        morphMeshes.push({
          mesh: skinned,
          dictionary: skinned.morphTargetDictionary,
          influences: skinned.morphTargetInfluences,
        });
      }
    }
  });

  const findNode = (name: string): THREE.Object3D | null =>
    root.getObjectByName(name) ?? null;

  const neck = findNode(AVATAR_BONE_NAMES.neck);
  const head = findNode(AVATAR_BONE_NAMES.head);
  const leftEye = findNode(AVATAR_BONE_NAMES.leftEye);
  const rightEye = findNode(AVATAR_BONE_NAMES.rightEye);
  const spine2 = findNode(AVATAR_BONE_NAMES.spine2);
  const leftShoulder = findNode(AVATAR_BONE_NAMES.leftShoulder);
  const rightShoulder = findNode(AVATAR_BONE_NAMES.rightShoulder);

  return {
    root,
    bones: {
      hips: findNode(AVATAR_BONE_NAMES.hips),
      spine: findNode(AVATAR_BONE_NAMES.spine),
      spine1: findNode(AVATAR_BONE_NAMES.spine1),
      spine2,
      neck,
      head,
      leftEye,
      rightEye,
      leftShoulder,
      rightShoulder,
    },
    restQuaternions: {
      neck: neck ? neck.quaternion.clone() : null,
      head: head ? head.quaternion.clone() : null,
      leftEye: leftEye ? leftEye.quaternion.clone() : null,
      rightEye: rightEye ? rightEye.quaternion.clone() : null,
      spine2: spine2 ? spine2.quaternion.clone() : null,
      leftShoulder: leftShoulder ? leftShoulder.quaternion.clone() : null,
      rightShoulder: rightShoulder ? rightShoulder.quaternion.clone() : null,
    },
    morphMeshes,
    summary: {
      boneNames: Array.from(boneNames),
      morphNames: Array.from(morphNames),
    },
  };
}

/**
 * Safely writes a morph target weight across all meshes exposing that target name.
 */
export function setMorphTargetWeight(
  rig: CharacterRig,
  targetName: string,
  weight: number,
): void {
  const clamped = Math.max(0, Math.min(1, weight));
  for (const entry of rig.morphMeshes) {
    const index = entry.dictionary[targetName];
    if (index !== undefined) {
      entry.influences[index] = clamped;
    }
  }
}

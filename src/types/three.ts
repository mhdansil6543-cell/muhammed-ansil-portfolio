import type * as THREE from "three";

export type SceneLifecycleStatus =
  | "INITIALIZING"
  | "RENDERER_READY"
  | "SCENE_READY"
  | "ANIMATION_READY"
  | "ERROR";

export type SceneFallbackReason =
  | "reduced-motion"
  | "webgl-unsupported"
  | "context-lost"
  | "timeout"
  | "error";

export interface SceneFallbackProps {
  reducedMotion?: boolean;
  reason?: SceneFallbackReason;
}

export interface SceneStageProps {
  className?: string;
}

export interface CameraViewportPreset {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

export interface CharacterPointerState {
  x: number;
  y: number;
  active: boolean;
  isTouch: boolean;
}

export interface MorphMeshTarget {
  mesh: THREE.SkinnedMesh;
  dictionary: Record<string, number>;
  influences: number[];
}

export interface CharacterRig {
  root: THREE.Object3D;
  bones: {
    hips: THREE.Object3D | null;
    spine: THREE.Object3D | null;
    spine1: THREE.Object3D | null;
    spine2: THREE.Object3D | null;
    neck: THREE.Object3D | null;
    head: THREE.Object3D | null;
    leftEye: THREE.Object3D | null;
    rightEye: THREE.Object3D | null;
    leftShoulder: THREE.Object3D | null;
    rightShoulder: THREE.Object3D | null;
  };
  restQuaternions: {
    neck: THREE.Quaternion | null;
    head: THREE.Quaternion | null;
    leftEye: THREE.Quaternion | null;
    rightEye: THREE.Quaternion | null;
    spine2: THREE.Quaternion | null;
    leftShoulder: THREE.Quaternion | null;
    rightShoulder: THREE.Quaternion | null;
  };
  morphMeshes: MorphMeshTarget[];
  summary: {
    boneNames: string[];
    morphNames: string[];
  };
}

export type SceneFallbackReason =
  | "reduced-motion"
  | "webgl-unsupported"
  | "context-lost"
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
  fov: number;
}

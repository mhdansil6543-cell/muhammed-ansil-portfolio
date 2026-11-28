"use client";

import { useEffect, useMemo, useRef } from "react";
import { PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type * as THREE from "three";
import type { CameraViewportPreset } from "@/types/three";

function getCameraPreset(widthPx: number, heightPx: number): CameraViewportPreset {
  const aspect = heightPx > 0 ? widthPx / heightPx : 1;

  if (widthPx < 640 || aspect < 0.95) {
    return {
      position: [0, 1.41, 1.66],
      lookAt: [0, 1.38, 0],
      fov: 35,
    };
  }
  if (widthPx < 1024) {
    return {
      position: [0, 1.32, 2.02],
      lookAt: [0, 1.29, 0],
      fov: 33,
    };
  }
  if (widthPx < 1366) {
    return {
      position: [0, 1.41, 1.9],
      lookAt: [0, 1.37, 0],
      fov: 32,
    };
  }
  return {
    position: [0, 1.5, 1.74],
    lookAt: [0, 1.46, 0],
    fov: 32,
  };
}

/**
 * Responsive default camera rig framing the upper-body 3D developer character
 * cleanly across desktop, tablet, and mobile viewports.
 */
export function SceneCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const invalidate = useThree((state) => state.invalidate);

  const preset = useMemo(
    () => getCameraPreset(width, height),
    [width, height],
  );

  useEffect(() => {
    const camera = cameraRef.current;
    if (!camera) {
      return;
    }
    camera.lookAt(...preset.lookAt);
    camera.updateProjectionMatrix();
    invalidate();
  }, [invalidate, preset.fov, preset.lookAt, preset.position]);

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={preset.position}
      fov={preset.fov}
      near={0.1}
      far={30}
    />
  );
}

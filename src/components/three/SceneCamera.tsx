"use client";

import { useEffect, useMemo, useRef } from "react";
import { PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type * as THREE from "three";
import type { CameraViewportPreset } from "@/types/three";

function getCameraPreset(widthPx: number, heightPx: number): CameraViewportPreset {
  const aspect = heightPx > 0 ? widthPx / heightPx : 1;

  if (widthPx < 420 || aspect < 0.85) {
    return {
      position: [0, 1.48, 1.68],
      lookAt: [0, 1.44, 0],
      fov: 35,
    };
  }
  if (widthPx < 640) {
    return {
      position: [0, 1.56, 1.64],
      lookAt: [0, 1.52, 0],
      fov: 34,
    };
  }
  return {
    position: [0, 1.59, 1.44],
    lookAt: [0, 1.55, 0],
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

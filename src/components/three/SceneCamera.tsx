"use client";

import { useEffect, useMemo, useRef } from "react";
import { PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type * as THREE from "three";
import type { CameraViewportPreset } from "@/types/three";

function getCameraPreset(widthPx: number): CameraViewportPreset {
  if (widthPx < 420) {
    return { position: [0, 1.35, 6.1], fov: 44 };
  }
  if (widthPx < 640) {
    return { position: [0, 1.35, 5.4], fov: 42 };
  }
  return { position: [0, 1.4, 4.9], fov: 40 };
}

/**
 * Responsive default camera rig that adapts framing to the Canvas container width
 * without running per-frame React state updates.
 */
export function SceneCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const width = useThree((state) => state.size.width);

  const preset = useMemo(() => getCameraPreset(width), [width]);

  useEffect(() => {
    const camera = cameraRef.current;
    if (!camera) {
      return;
    }
    camera.lookAt(0, 0.1, 0);
    camera.updateProjectionMatrix();
  }, [preset.fov, preset.position]);

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={preset.position}
      fov={preset.fov}
      near={0.1}
      far={40}
    />
  );
}

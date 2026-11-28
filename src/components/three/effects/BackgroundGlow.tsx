"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface BackgroundGlowProps {
  isNarrowViewport?: boolean;
}

/**
 * Generates a soft procedural radial glow texture on an offscreen canvas
 * so no external image request is needed and disposal is deterministic.
 */
function createRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") {
    return null;
  }

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return null;
  }

  const half = size * 0.5;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, innerColor);
  gradient.addColorStop(0.35, midColor);
  gradient.addColorStop(0.7, outerColor);
  gradient.addColorStop(1, "rgba(8, 9, 13, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Seamless 3D volumetric-style cyan/teal halo behind the central developer avatar
 * plus a secondary soft violet aura blending cleanly into `#08090D`.
 */
export function BackgroundGlow({ isNarrowViewport = false }: BackgroundGlowProps) {
  const cyanTexture = useMemo(
    () =>
      createRadialGlowTexture(
        "rgba(34, 211, 238, 0.34)",
        "rgba(20, 184, 166, 0.16)",
        "rgba(13, 148, 136, 0.04)",
      ),
    [],
  );

  const violetTexture = useMemo(
    () =>
      createRadialGlowTexture(
        "rgba(139, 92, 246, 0.24)",
        "rgba(124, 58, 237, 0.11)",
        "rgba(88, 28, 135, 0.02)",
      ),
    [],
  );

  useEffect(() => {
    return () => {
      cyanTexture?.dispose();
      violetTexture?.dispose();
    };
  }, [cyanTexture, violetTexture]);

  if (!cyanTexture || !violetTexture) {
    return null;
  }

  return (
    <group aria-hidden="true">
      {/* Primary cyan/teal rim aura directly behind character head & shoulders */}
      <mesh position={[0, 1.48, -0.78]} scale={isNarrowViewport ? [1.75, 1.75, 1] : [2.35, 2.25, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={cyanTexture}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Secondary soft purple wash balancing upper-right orb atmosphere */}
      <mesh position={[0.42, 1.66, -1.05]} scale={isNarrowViewport ? [1.5, 1.5, 1] : [2.1, 2.0, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={violetTexture}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

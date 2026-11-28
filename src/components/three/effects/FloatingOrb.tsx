"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS } from "@/styles/tokens";

export interface FloatingOrbProps {
  isPaused: boolean;
  osReducedMotion: boolean;
  isNarrowViewport?: boolean;
}

/**
 * Secondary atmospheric glowing purple orb floating gently in the upper-right 3D background.
 * Animates via refs inside `useFrame` and freezes cleanly when paused or under reduced motion.
 */
export function FloatingOrb({
  isPaused,
  osReducedMotion,
  isNarrowViewport = false,
}: FloatingOrbProps) {
  const groupRef = useRef<THREE.Group>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const basePosition: [number, number, number] = isNarrowViewport
    ? [0.46, 1.72, -0.82]
    : [0.68, 1.78, -0.85];

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    if (isPaused || osReducedMotion) {
      group.position.set(basePosition[0], basePosition[1], basePosition[2]);
      group.scale.setScalar(1);
      if (haloMatRef.current) {
        haloMatRef.current.opacity = 0.22;
      }
      return;
    }

    const t = state.clock.elapsedTime;
    group.position.x = basePosition[0] + Math.sin(t * 0.55) * 0.018;
    group.position.y = basePosition[1] + Math.sin(t * 0.95) * 0.036;
    group.position.z = basePosition[2];

    const pulse = 1 + Math.sin(t * 1.4) * 0.04;
    group.scale.setScalar(pulse);
    if (haloMatRef.current) {
      haloMatRef.current.opacity = 0.2 + Math.sin(t * 1.4) * 0.045;
    }
  });

  return (
    <group ref={groupRef} position={basePosition}>
      {/* Luminous purple core */}
      <mesh>
        <sphereGeometry args={[isNarrowViewport ? 0.068 : 0.082, 32, 32]} />
        <meshStandardMaterial
          color="#A855F7"
          emissive={COLORS.primary}
          emissiveIntensity={1.65}
          roughness={0.22}
          metalness={0.15}
        />
      </mesh>

      {/* Soft translucent outer glow shell */}
      <mesh scale={1.75}>
        <sphereGeometry args={[isNarrowViewport ? 0.068 : 0.082, 24, 24]} />
        <meshBasicMaterial
          ref={haloMatRef}
          color="#C084FC"
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight
        color={COLORS.primary}
        intensity={1.6}
        distance={3.2}
        decay={2}
      />
    </group>
  );
}

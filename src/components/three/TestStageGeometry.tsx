"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { COLORS } from "@/styles/tokens";

/**
 * Minimal Phase 2.1 test geometry used solely to validate camera framing,
 * material reflections, shadows, and ref-driven frame updates.
 */
export function TestStageGeometry() {
  const rotorRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    if (rotorRef.current) {
      rotorRef.current.rotation.y += safeDelta * 0.35;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= safeDelta * 0.2;
    }
  });

  return (
    <group position={[0, 0.1, 0]}>
      <group ref={rotorRef} position={[0, 0.35, 0]}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[0.88, 1]} />
          <meshStandardMaterial
            color="#1c1936"
            roughness={0.28}
            metalness={0.78}
            envMapIntensity={1.15}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[1.38, 0.018, 12, 64]} />
          <meshStandardMaterial
            color={COLORS.secondary}
            emissive={COLORS.secondary}
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>
      </group>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.95, 0]}
        receiveShadow
      >
        <circleGeometry args={[3.2, 48]} />
        <meshStandardMaterial
          color={COLORS.surface}
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>
    </group>
  );
}

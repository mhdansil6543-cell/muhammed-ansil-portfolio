"use client";

import { COLORS } from "@/styles/tokens";

/**
 * Studio portrait lighting rig highlighting the character's face, eyes, hair,
 * and outfit with violet (#8B5CF6) and cyan (#22D3EE) rim accents.
 */
export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.7} color="#f4f4f5" />
      <hemisphereLight args={["#e0e7ff", "#10131C", 0.6]} />

      {/* Warm-neutral front-top key light for natural facial modeling */}
      <directionalLight
        position={[1.8, 2.8, 3.2]}
        intensity={2.05}
        color="#fffbf5"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={10}
        shadow-camera-left={-1.5}
        shadow-camera-right={1.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-0.5}
        shadow-bias={-0.0003}
      />

      {/* Soft front facial fill preventing harsh under-eye shadows */}
      <directionalLight
        position={[-1.6, 1.6, 2.5]}
        intensity={0.95}
        color="#e0e7ff"
      />

      {/* Crisp frontal eye specular catchlight */}
      <pointLight
        position={[0.35, 1.72, 1.35]}
        intensity={1.6}
        distance={5}
        decay={2}
        color="#ffffff"
      />

      {/* Brand violet and cyan silhouette rim highlights */}
      <pointLight
        position={[-1.5, 1.9, -1.1]}
        intensity={9}
        distance={8}
        decay={2}
        color={COLORS.primary}
      />

      <pointLight
        position={[1.5, 1.7, -1.1]}
        intensity={8}
        distance={8}
        decay={2}
        color={COLORS.secondary}
      />
    </>
  );
}

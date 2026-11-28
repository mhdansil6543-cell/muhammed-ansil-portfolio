"use client";

import { COLORS } from "@/styles/tokens";

/**
 * Cinematic portrait lighting rig featuring soft facial illumination,
 * cyan/teal behind-character glow rim, and purple rim accent from upper-right orb.
 */
export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.62} color="#f4f4f5" />
      <hemisphereLight args={["#dbeafe", "#08090D", 0.58]} />

      {/* Warm-neutral front-top key light for crisp facial modeling */}
      <directionalLight
        position={[1.5, 2.6, 3.1]}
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

      {/* Soft front-left cool facial fill preventing harsh shadows */}
      <directionalLight
        position={[-1.6, 1.55, 2.4]}
        intensity={1.0}
        color="#e0f2fe"
      />

      {/* Crisp frontal eye specular catchlight */}
      <pointLight
        position={[0.25, 1.72, 1.45]}
        intensity={1.55}
        distance={5}
        decay={2}
        color="#ffffff"
      />

      {/* Cyan / teal rim highlights behind left shoulder & crown */}
      <pointLight
        position={[-1.05, 1.82, -1.0]}
        intensity={10.5}
        distance={8}
        decay={2}
        color={COLORS.secondary}
      />

      <pointLight
        position={[0, 1.52, -1.15]}
        intensity={7.5}
        distance={7}
        decay={2}
        color="#14b8a6"
      />

      {/* Purple rim accent aligned with upper-right floating orb */}
      <pointLight
        position={[1.38, 1.86, -0.95]}
        intensity={10.5}
        distance={8}
        decay={2}
        color={COLORS.primary}
      />
    </>
  );
}

"use client";

import { COLORS } from "@/styles/tokens";

/**
 * Studio lighting foundation aligned with the portfolio's violet (#8B5CF6) and cyan (#22D3EE) accents.
 */
export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.35} color="#c4b5fd" />
      <hemisphereLight args={["#e4e4e7", COLORS.background, 0.35]} />

      <directionalLight
        position={[4, 6, 4]}
        intensity={1.75}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
        shadow-bias={-0.0004}
      />

      <pointLight
        position={[-3.2, 2.1, 2.4]}
        intensity={10}
        distance={10}
        decay={2}
        color={COLORS.primary}
      />

      <pointLight
        position={[3.2, -0.4, 2.4]}
        intensity={8}
        distance={10}
        decay={2}
        color={COLORS.secondary}
      />
    </>
  );
}

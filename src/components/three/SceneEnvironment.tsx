"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { COLORS } from "@/styles/tokens";

/**
 * Procedural environment reflections baked once on mount (`frames={1}`)
 * with zero external HDRI network dependencies.
 */
export function SceneEnvironment() {
  return (
    <Environment resolution={128} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          position={[0, 4, -2]}
          scale={[6, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color={COLORS.primary}
          position={[-4, 1.5, 1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[4, 1.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color={COLORS.secondary}
          position={[4, 0.5, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[4, 1.5, 1]}
        />
      </group>
    </Environment>
  );
}

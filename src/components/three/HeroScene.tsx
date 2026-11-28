"use client";

import { COLORS } from "@/styles/tokens";
import { SceneCamera } from "./SceneCamera";
import { SceneEnvironment } from "./SceneEnvironment";
import { SceneLighting } from "./SceneLighting";
import { TestStageGeometry } from "./TestStageGeometry";

/**
 * Root 3D scene graph assembling background, depth fog, camera, lighting,
 * procedural environment, and initial Module 2.1 test geometry.
 */
export function HeroScene() {
  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 7, 16]} />
      <SceneCamera />
      <SceneLighting />
      <SceneEnvironment />
      <TestStageGeometry />
    </>
  );
}

"use client";

import { useRef } from "react";
import { motion, useTransform } from "motion/react";
import { CINEMATIC_EASE } from "@/components/animations/animationVariants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export type SectionAtmosphereVariant =
  | "violet-right"
  | "cyan-left"
  | "cyan-violet"
  | "violet-left";

export interface SectionAtmosphereProps {
  variant?: SectionAtmosphereVariant;
}

/**
 * Hero-matching ambient lighting & subtle floating sphere accent for seamless sections.
 * Feathered vertically via CSS mask-image so background glows never form horizontal seams.
 */
export function SectionAtmosphere({
  variant = "violet-right",
}: SectionAtmosphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScrollProgress({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [22, -22],
  );
  const washOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [0.75, 0.75, 0.75] : [0.35, 1, 0.35],
  );

  const isRightOrb = variant === "violet-right" || variant === "cyan-violet";
  const isDualWash = variant === "cyan-violet" || variant === "cyan-left";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
      }}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Smooth vertically feathered cyan / purple atmospheric wash */}
      <motion.div
        style={{ opacity: washOpacity }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: isDualWash
              ? "radial-gradient(ellipse 42% 46% at 18% 50%, rgb(34 211 238 / 0.08), transparent 68%), radial-gradient(ellipse 38% 44% at 84% 55%, rgb(139 92 246 / 0.09), transparent 68%)"
              : "radial-gradient(ellipse 40% 46% at 82% 45%, rgb(139 92 246 / 0.09), transparent 68%), radial-gradient(ellipse 36% 42% at 20% 60%, rgb(34 211 238 / 0.06), transparent 68%)",
          }}
        />
      </motion.div>

      {/* Secondary ambient purple sphere echoing Hero FloatingOrb */}
      <motion.div
        style={{ y: parallaxY }}
        className={
          isRightOrb
            ? "absolute top-20 right-6 sm:right-14"
            : "absolute top-20 left-6 sm:left-14"
        }
      >
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [-7, 7, -7],
                  scale: [0.97, 1.04, 0.97],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative flex size-16 items-center justify-center sm:size-20"
        >
          <span
            className="absolute inset-0 rounded-full opacity-55"
            style={{
              background:
                "radial-gradient(circle, rgb(168 85 247 / 0.34) 0%, rgb(139 92 246 / 0.1) 52%, transparent 74%)",
            }}
          />
          <span
            className="size-4 rounded-full shadow-[0_0_22px_rgb(168_85_247_/_0.65)] sm:size-5"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #E9D5FF 0%, #A855F7 48%, #6D28D9 100%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Subtle cyan highlight orb for depth contrast */}
      <motion.div
        style={{ y: parallaxY }}
        initial={{ opacity: 0.45 }}
        whileInView={{ opacity: 0.7 }}
        transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
        className={
          isRightOrb
            ? "absolute bottom-20 left-8 hidden sm:block"
            : "absolute bottom-20 right-8 hidden sm:block"
        }
      >
        <span
          className="block size-24 rounded-full opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgb(34 211 238 / 0.2) 0%, rgb(20 184 166 / 0.06) 55%, transparent 75%)",
          }}
        />
      </motion.div>
    </div>
  );
}

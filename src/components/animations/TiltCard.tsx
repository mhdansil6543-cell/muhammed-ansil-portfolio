"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export interface TiltCardProps {
  children: ReactNode;
  maxTiltDeg?: number;
  className?: string;
}

/**
 * Subtle desktop-only 3D perspective card tilt that automatically stays disabled
 * on coarse touch devices and when `prefers-reduced-motion` is requested.
 */
export function TiltCard({
  children,
  maxTiltDeg = 3.5,
  className,
}: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHoverTilt(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = canHoverTilt && !reducedMotion;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * maxTiltDeg * 2);
    rawRotateY.set(px * maxTiltDeg * 2);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          enabled
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className={cn("h-full", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}

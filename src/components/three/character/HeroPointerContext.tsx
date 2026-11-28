"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import type { CharacterPointerState } from "@/types/three";

interface HeroPointerContextValue {
  pointerRef: React.RefObject<CharacterPointerState>;
  registerStageElement: (element: HTMLElement | null) => void;
}

const DEFAULT_POINTER_STATE: CharacterPointerState = {
  x: 0,
  y: 0,
  active: false,
  isTouch: false,
};

const HeroPointerContext = createContext<HeroPointerContextValue | null>(null);

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export interface HeroPointerProviderProps {
  children: ReactNode;
  className?: string;
}

/**
 * Captures pointer movement strictly within the Hero container (`HeroSection`)
 * and normalizes coordinates relative to the 3D scene container without per-frame React state updates.
 */
export function HeroPointerProvider({
  children,
  className,
}: HeroPointerProviderProps) {
  const heroContainerRef = useRef<HTMLDivElement>(null);
  const stageElementRef = useRef<HTMLElement | null>(null);
  const touchResetTimerRef = useRef<number | null>(null);
  const pointerRef = useRef<CharacterPointerState>({ ...DEFAULT_POINTER_STATE });

  useEffect(() => {
    return () => {
      if (touchResetTimerRef.current !== null) {
        window.clearTimeout(touchResetTimerRef.current);
      }
    };
  }, []);

  const registerStageElement = useCallback((element: HTMLElement | null) => {
    stageElementRef.current = element;
  }, []);

  const updatePointerFromClient = useCallback(
    (clientX: number, clientY: number, isTouch: boolean) => {
      const referenceEl = stageElementRef.current ?? heroContainerRef.current;
      if (!referenceEl) {
        return;
      }

      const rect = referenceEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }

      const normalizedX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const normalizedY = -(((clientY - rect.top) / rect.height) * 2 - 1);

      pointerRef.current.x = clamp(normalizedX, -1.6, 1.6);
      pointerRef.current.y = clamp(normalizedY, -1.2, 1.2);
      pointerRef.current.active = true;
      pointerRef.current.isTouch = isTouch;
    },
    [],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      // Do not intercept continuous touch drags so mobile vertical scrolling stays fluid.
      if (event.pointerType === "touch") {
        return;
      }
      updatePointerFromClient(event.clientX, event.clientY, false);
    },
    [updatePointerFromClient],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "touch") {
        return;
      }
      updatePointerFromClient(event.clientX, event.clientY, true);
      if (touchResetTimerRef.current !== null) {
        window.clearTimeout(touchResetTimerRef.current);
      }
      touchResetTimerRef.current = window.setTimeout(() => {
        pointerRef.current.active = false;
      }, 1800);
    },
    [updatePointerFromClient],
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  const value = useMemo<HeroPointerContextValue>(
    () => ({ pointerRef, registerStageElement }),
    [registerStageElement],
  );

  return (
    <HeroPointerContext.Provider value={value}>
      <div
        ref={heroContainerRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        className={className}
      >
        {children}
      </div>
    </HeroPointerContext.Provider>
  );
}

/**
 * Returns the hero pointer tracking ref and stage registration helper.
 * Falls back safely to a local inert ref if mounted outside `HeroPointerProvider`.
 */
export function useHeroPointer(): HeroPointerContextValue {
  const ctx = useContext(HeroPointerContext);
  const fallbackRef = useRef<CharacterPointerState>({ ...DEFAULT_POINTER_STATE });
  const noopRegister = useCallback(() => {}, []);

  return ctx ?? { pointerRef: fallbackRef, registerStageElement: noopRegister };
}

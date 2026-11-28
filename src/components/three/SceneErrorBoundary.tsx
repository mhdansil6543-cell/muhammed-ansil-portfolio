"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { SceneFallback } from "./SceneFallback";

export interface SceneErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

/**
 * Isolates runtime WebGL or Three.js scene errors so the portfolio page continues
 * rendering smoothly with a static fallback.
 */
export class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  public state: SceneErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    if (process.env.NODE_ENV === "development") {
      console.error("3D scene boundary caught an error:", error, info);
    }
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? <SceneFallback reason="error" />;
    }

    return this.props.children;
  }
}

"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export interface MotionProviderProps {
  readonly children: ReactNode;
}

/**
 * Global Framer Motion configuration respecting the user's
 * prefers-reduced-motion OS accessibility setting across all animations.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

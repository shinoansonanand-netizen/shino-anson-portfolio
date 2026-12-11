"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
  /** Play subtle entrance immediately without waiting for scroll intersection */
  readonly immediate?: boolean;
}

/**
 * Basic compositor-friendly entrance wrapper.
 * Automatically renders statically when prefers-reduced-motion is enabled.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  immediate = false,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, isInView } = useInView<HTMLDivElement>();

  const style: CSSProperties | undefined =
    delayMs > 0 && !prefersReducedMotion
      ? {
          animationDelay: `${delayMs}ms`,
          transitionDelay: `${delayMs}ms`,
        }
      : undefined;

  if (immediate) {
    return (
      <div
        style={style}
        className={cn(!prefersReducedMotion && "animate-fade-up", className)}
      >
        {children}
      </div>
    );
  }

  const visible = prefersReducedMotion || isInView;

  return (
    <div
      ref={ref}
      style={style}
      data-reveal={visible ? "visible" : "hidden"}
      className={cn("reveal-item", className)}
    >
      {children}
    </div>
  );
}

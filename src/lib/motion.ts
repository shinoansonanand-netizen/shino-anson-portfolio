/**
 * Shared motion tokens and timing constants for Phase 1 & upcoming phases.
 * Keep actual transitions aligned with CSS custom properties in src/styles/tokens.css.
 */
export const MOTION_DURATIONS = {
  fastMs: 160,
  baseMs: 260,
  slowMs: 480,
} as const;

export const MOTION_EASING = {
  cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
  standard: "cubic-bezier(0.2, 0, 0, 1)",
} as const;

export const MOTION_STAGGER = {
  tightMs: 50,
  baseMs: 85,
  relaxedMs: 120,
} as const;

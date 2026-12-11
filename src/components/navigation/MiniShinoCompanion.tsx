"use client";

import { motion } from "framer-motion";
import { MiniShinoAvatar } from "@/components/navigation/MiniShinoAvatar";
import { cn } from "@/lib/cn";

export interface MiniShinoCompanionProps {
  readonly message: string;
  readonly accent?: "violet" | "cyan";
  readonly className?: string;
}

/**
 * Contextual inline Mini Shino companion reusing the existing chibi avatar.
 * Designed for tasteful section companionship without cluttering the interface.
 */
export function MiniShinoCompanion({
  message,
  accent = "violet",
  className,
}: MiniShinoCompanionProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "inline-flex items-center gap-3 rounded-2xl border bg-surface/90 p-2 pr-4 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.85)] backdrop-blur-md",
        accent === "cyan"
          ? "border-[var(--border-accent-cyan)]"
          : "border-[var(--border-accent)]",
        className,
      )}
    >
      <div
        className={cn(
          "size-10 shrink-0 overflow-hidden rounded-full border bg-background",
          accent === "cyan" ? "border-accent-secondary" : "border-accent-primary",
        )}
      >
        <MiniShinoAvatar size={40} decorative />
      </div>
      <div className="text-left">
        <p className="font-mono text-[0.625rem] tracking-[0.12em] uppercase text-foreground-muted">
          Mini Shino
        </p>
        <p className="text-xs font-medium leading-snug text-foreground">
          &ldquo;{message}&rdquo;
        </p>
      </div>
    </motion.div>
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type SurfaceVariant = "default" | "elevated" | "subtle";

const surfaceVariants: Record<SurfaceVariant, string> = {
  default: "bg-surface border-border-subtle shadow-[var(--shadow-surface)]",
  elevated:
    "bg-surface-elevated border-border-default shadow-[var(--shadow-surface)]",
  subtle: "bg-background-secondary/80 border-border-subtle",
};

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  readonly variant?: SurfaceVariant;
  readonly interactive?: boolean;
}

export function Surface({
  variant = "default",
  interactive = false,
  className,
  children,
  ...props
}: SurfaceProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border",
        surfaceVariants[variant],
        interactive &&
          "transition-[border-color,background-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-cinematic)] hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

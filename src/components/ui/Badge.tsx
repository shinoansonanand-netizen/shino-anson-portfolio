import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "neutral" | "violet" | "cyan";

const badgeVariants: Record<BadgeVariant, string> = {
  neutral:
    "bg-surface text-foreground-secondary border-border-default",
  violet:
    "bg-[var(--accent-primary-soft)] text-foreground border-[var(--border-accent)]",
  cyan: "bg-[var(--accent-secondary-soft)] text-foreground border-[var(--border-accent-cyan)]",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-[0.01em]",
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

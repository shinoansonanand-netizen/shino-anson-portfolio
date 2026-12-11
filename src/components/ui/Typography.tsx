import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type HeadingTag = "h1" | "h2" | "h3" | "h4";
type HeadingSize = "display" | "h1" | "h2" | "h3";

const headingSizeClasses: Record<HeadingSize, string> = {
  display: "text-[length:var(--text-display)] leading-[1.08] font-semibold",
  h1: "text-[length:var(--text-h1)] leading-[1.14] font-semibold",
  h2: "text-[length:var(--text-h2)] leading-[1.22] font-semibold",
  h3: "text-[length:var(--text-h3)] leading-[1.3] font-medium",
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  readonly as?: HeadingTag;
  readonly size?: HeadingSize;
}

export function Heading({
  as: Tag = "h2",
  size = "h2",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-display text-foreground tracking-[-0.025em]",
        headingSizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type TextVariant = "lead" | "body" | "secondary" | "caption";

const textVariantClasses: Record<TextVariant, string> = {
  lead: "text-[length:var(--text-lead)] leading-[1.65] text-foreground-secondary max-w-[65ch]",
  body: "text-[length:var(--text-body)] leading-[1.65] text-foreground max-w-[68ch]",
  secondary:
    "text-[length:var(--text-sm)] leading-[1.65] text-foreground-secondary max-w-[68ch]",
  caption: "text-[length:var(--text-xs)] leading-[1.5] text-foreground-muted",
};

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  readonly variant?: TextVariant;
}

export function Text({
  variant = "body",
  className,
  children,
  ...props
}: TextProps) {
  return (
    <p className={cn(textVariantClasses[variant], className)} {...props}>
      {children}
    </p>
  );
}

export interface EyebrowProps {
  readonly children: ReactNode;
  readonly accent?: "violet" | "cyan";
  readonly className?: string;
}

export function Eyebrow({
  children,
  accent = "violet",
  className,
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.14em] uppercase",
        accent === "cyan" ? "text-accent-secondary" : "text-accent-primary-hover",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          accent === "cyan" ? "bg-accent-secondary" : "bg-accent-primary",
        )}
      />
      {children}
    </span>
  );
}

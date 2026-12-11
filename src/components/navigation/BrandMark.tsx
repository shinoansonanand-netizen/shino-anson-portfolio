import Link from "next/link";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

export interface BrandMarkProps {
  readonly className?: string;
  readonly onClick?: () => void;
}

export function BrandMark({ className, onClick }: BrandMarkProps) {
  const baseWord = profileConfig.wordmark.replace(/\.$/, "");
  const hasDot = profileConfig.wordmark.endsWith(".");

  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-11 items-center font-display text-lg font-bold tracking-[0.14em] text-foreground transition-colors duration-[var(--duration-fast)] hover:text-foreground",
        className,
      )}
    >
      <span>{baseWord}</span>
      {hasDot && (
        <span
          aria-hidden="true"
          className="text-accent-primary transition-transform duration-[var(--duration-fast)] group-hover:scale-125"
        >
          .
        </span>
      )}
      <span className="sr-only"> — Home</span>
    </Link>
  );
}

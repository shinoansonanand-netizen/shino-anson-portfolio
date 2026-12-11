"use client";

import { Container } from "@/components/ui/Container";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { BrandMark } from "./BrandMark";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  const isScrolled = useScrolled(12);

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-header)] w-full border-b transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
        isScrolled
          ? "border-border-default bg-[var(--surface-glass)] backdrop-blur-xl shadow-[0_10px_30px_-20px_rgba(0,0,0,0.85)]"
          : "border-border-subtle/70 bg-background/75 backdrop-blur-md",
      )}
    >
      <Container>
        <div className="flex min-h-[var(--header-height)] items-center justify-between gap-4">
          <BrandMark />
          <DesktopNav />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

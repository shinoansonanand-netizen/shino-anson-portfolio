"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { ProjectVisualSlide } from "@/data/projects";
import { cn } from "@/lib/cn";
import { CaseStudyVisualMockup } from "./CaseStudyVisualMockup";

export interface ProjectGalleryProps {
  readonly slides: readonly ProjectVisualSlide[];
  readonly projectName: string;
}

export function ProjectGallery({ slides, projectName }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  if (!activeSlide) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="space-y-4">
      {/* Main Interactive Visual Stage */}
      <div className="overflow-hidden rounded-3xl border border-border-default bg-background-secondary p-3 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.9)] sm:p-4">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-background">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {activeSlide.imageSrc ? (
                <Image
                  src={activeSlide.imageSrc}
                  alt={activeSlide.imageAlt}
                  fill
                  loading="lazy"
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 85vw"
                  className="object-cover"
                />
              ) : (
                <CaseStudyVisualMockup variant={activeSlide.variant} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Explicit Conceptual Preview Disclosure Badge */}
          <div className="pointer-events-none absolute top-3.5 right-3.5 z-10">
            <Badge
              variant={activeSlide.isConceptual ? "violet" : "cyan"}
              className="backdrop-blur-md"
            >
              <Layers className="size-3" aria-hidden="true" />
              <span>
                {activeSlide.isConceptual
                  ? "Conceptual UI Preview"
                  : "Application Screenshot"}
              </span>
            </Badge>
          </div>
        </div>

        {/* Caption & Slide Controls */}
        <div className="mt-4 flex flex-col gap-4 px-2 pb-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-foreground sm:text-base">
              {activeSlide.title}
            </p>
            <p className="max-w-[66ch] text-xs leading-relaxed text-foreground-secondary sm:text-sm">
              {activeSlide.caption}
            </p>
          </div>

          {slides.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Previous ${projectName} preview`}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-border-default bg-surface text-foreground transition-colors hover:border-[var(--border-accent)] hover:bg-surface-elevated cursor-pointer"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <span className="min-w-12 text-center font-mono text-xs text-foreground-secondary">
                0{activeIndex + 1} / 0{slides.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label={`Next ${projectName} preview`}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-border-default bg-surface text-foreground transition-colors hover:border-[var(--border-accent)] hover:bg-surface-elevated cursor-pointer"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Slide Selector Thumbnails */}
      {slides.length > 1 && (
        <ul
          aria-label={`${projectName} visual previews`}
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {slides.map((slide, index) => {
            const isSelected = index === activeIndex;
            return (
              <li key={slide.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-[border-color,background-color,box-shadow] duration-[var(--duration-fast)] cursor-pointer",
                    isSelected
                      ? "border-[var(--border-accent)] bg-surface-elevated shadow-[0_0_24px_-12px_rgba(135,87,255,0.5)]"
                      : "border-border-subtle bg-surface/70 hover:border-border-default hover:bg-surface",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold",
                      isSelected
                        ? "bg-accent-primary-solid text-foreground"
                        : "bg-background-secondary text-foreground-muted",
                    )}
                  >
                    0{index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-foreground">
                      {slide.title}
                    </span>
                    <span className="block font-mono text-[0.625rem] text-foreground-muted">
                      {slide.isConceptual ? "Conceptual preview" : "Screenshot"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

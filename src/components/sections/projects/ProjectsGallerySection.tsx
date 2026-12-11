"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import {
  type ProjectFilterCategory,
  projectsData,
} from "@/data/projects";
import { cn } from "@/lib/cn";
import { CaseStudyVisualMockup } from "./CaseStudyVisualMockup";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

type FilterOption = "all" | ProjectFilterCategory;

const FILTER_OPTIONS: readonly { readonly key: FilterOption; readonly label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "web-platform", label: "Web & Platforms" },
  { key: "desktop-systems", label: "Desktop Systems" },
];

export function ProjectsGallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const visibleProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.filterCategory === activeFilter);

  return (
    <section className="py-12 pb-24 sm:py-16 sm:pb-28 lg:py-20">
      <Container>
        {/* Editorial Projects Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
            >
              <Eyebrow>Project Showcase</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.06, ease: EASE_CINEMATIC }}
              className="font-display text-[length:clamp(2.15rem,1.45rem+2.8vw,4rem)] leading-[1.05] font-bold tracking-[-0.03em] text-foreground"
            >
              TURNING IDEAS INTO{" "}
              <span className="text-gradient-violet">REALITY.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.14, ease: EASE_CINEMATIC }}
            >
              <Text variant="lead" className="max-w-[58ch]">
                Every project starts with a problem, an idea, and the curiosity
                to build something better.
              </Text>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_CINEMATIC }}
          >
            <MiniShinoCompanion message="Curious about how I built this?" />
          </motion.div>
        </div>

        {/* Filter Bar & Conceptual Preview Note */}
        <div className="mt-10 flex flex-col gap-4 border-y border-border-subtle/70 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border-subtle bg-background-secondary/80 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.key;
              const optionCount =
                option.key === "all"
                  ? projectsData.length
                  : projectsData.filter((p) => p.filterCategory === option.key)
                      .length;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.key)}
                  className={cn(
                    "relative z-10 inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors duration-[var(--duration-fast)] cursor-pointer",
                    isSelected
                      ? "text-foreground"
                      : "text-foreground-secondary hover:text-foreground",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-accent)] bg-surface shadow-[0_0_20px_-10px_rgba(135,87,255,0.6)]"
                    />
                  )}
                  <span>{option.label}</span>
                  <span className="font-mono text-[0.6875rem] text-foreground-muted">
                    ({optionCount})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="inline-flex items-center gap-2 font-mono text-xs text-foreground-muted">
            <Layers
              className="size-3.5 text-accent-primary-hover"
              aria-hidden="true"
            />
            <span>Visuals are original conceptual UI previews</span>
          </p>
          <p role="status" aria-live="polite" className="sr-only">
            Showing {visibleProjects.length}{" "}
            {visibleProjects.length === 1 ? "project" : "projects"}.
          </p>
        </div>

        {/* Project Gallery Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-border-subtle bg-surface p-8 text-center">
            <p className="font-display text-base font-semibold text-foreground">
              No projects match this filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-4 inline-flex min-h-10 items-center rounded-xl border border-border-default bg-background-secondary px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-[var(--border-accent)] cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
        <ul
          className={cn(
            "mt-10 grid grid-cols-1 gap-7 lg:gap-8",
            visibleProjects.length === 3
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "md:grid-cols-2",
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const leadSlide = project.gallery[0];
              return (
                <motion.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.46,
                    delay: index * 0.06,
                    ease: EASE_CINEMATIC,
                  }}
                  whileHover={{ y: -5 }}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)]">
                    {/* Top Conceptual Preview Composition */}
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open ${project.name} case study`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border-subtle"
                    >
                      {leadSlide && (
                        <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-cinematic)] group-hover:scale-[1.02]">
                          <CaseStudyVisualMockup
                            variant={leadSlide.variant}
                            compact
                          />
                        </div>
                      )}
                      <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-border-default bg-background/82 px-2.5 py-1 font-mono text-[0.625rem] text-foreground-secondary backdrop-blur-md">
                        Conceptual Preview
                      </span>
                    </Link>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs tracking-[0.1em] uppercase text-accent-secondary">
                            {project.category}
                          </span>
                          <Badge variant="violet" className="text-[0.6875rem]">
                            {project.statusLabel}
                          </Badge>
                        </div>

                        <div className="space-y-2">
                          <Heading as="h2" size="h2" className="text-xl sm:text-2xl">
                            {project.name}
                          </Heading>
                          <Text variant="secondary">{project.tagline}</Text>
                        </div>

                        <ul
                          aria-label={`${project.name} technology stack`}
                          className="flex flex-wrap gap-2 pt-1"
                        >
                          {project.tags.map((tag) => (
                            <li key={tag}>
                              <Badge variant="neutral">{tag}</Badge>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-5">
                        <ButtonLink
                          href={`/projects/${project.slug}`}
                          variant="secondary"
                          size="sm"
                          rightIcon={
                            <ArrowUpRight
                              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          }
                        >
                          View Case Study
                          <span className="sr-only"> — {project.name}</span>
                        </ButtonLink>

                        <span className="font-mono text-xs text-foreground-muted">
                          0{index + 1}
                        </span>
                      </div>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
        )}

        {/* Bottom Collaboration Continuation */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/65 px-6 py-5">
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              Interested in collaborating on a build?
            </p>
            <p className="text-sm text-foreground-secondary">
              Explore my technical skill set or reach out directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href="/contact"
              variant="primary"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Get in Touch
            </ButtonLink>
            <ButtonLink href="/skills" variant="secondary">
              Discover Skills
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

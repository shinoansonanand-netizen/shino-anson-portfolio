"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Mic,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import type { SkillCategoryId } from "@/data/types";
import { cn } from "@/lib/cn";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

type SkillFilter = "all" | SkillCategoryId;

const CATEGORY_ICONS: Record<SkillCategoryId, typeof Code2> = {
  "programming-languages": Code2,
  "frontend-development": Layout,
  "backend-development": Server,
  databases: Database,
  "ai-data-science": BrainCircuit,
  "desktop-development": Monitor,
  "developer-tools": Wrench,
  "communication-leadership": Mic,
};

export function SkillsShowcaseSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillFilter>("all");
  const categories = profileConfig.skillCategories;

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((category) => category.id === selectedCategory);

  const totalSkillsCount = categories.reduce(
    (sum, category) => sum + category.skills.length,
    0,
  );

  return (
    <section className="py-12 pb-24 sm:py-16 sm:pb-28 lg:py-20">
      <Container>
        {/* Editorial Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
            >
              <Eyebrow>Technical &amp; Communication Skills</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.06, ease: EASE_CINEMATIC }}
              className="font-display text-[length:clamp(2.1rem,1.4rem+2.8vw,3.95rem)] leading-[1.06] font-bold tracking-[-0.03em] text-foreground"
            >
              SKILLS GROUNDED IN{" "}
              <span className="text-gradient-violet">REAL WORK.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.14, ease: EASE_CINEMATIC }}
            >
              <Text variant="lead" className="max-w-[60ch]">
                Technologies, system architectures, and communication
                disciplines backed directly by my projects, B.Tech coursework,
                and verified experience — without arbitrary ratings or
                percentages.
              </Text>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_CINEMATIC }}
          >
            <MiniShinoCompanion message="Every skill ties back to real work!" />
          </motion.div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-10 border-y border-border-subtle/70 py-5">
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "relative z-10 inline-flex min-h-9 items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors duration-[var(--duration-fast)] cursor-pointer",
                selectedCategory === "all"
                  ? "border-transparent text-foreground"
                  : "border-border-subtle bg-background-secondary/70 text-foreground-secondary hover:border-border-default hover:text-foreground",
              )}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="skills-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-accent)] bg-surface shadow-[0_0_20px_-10px_rgba(135,87,255,0.6)]"
                />
              )}
              <span>All Categories</span>
              <span className="font-mono text-[0.625rem] text-foreground-muted">
                {totalSkillsCount}
              </span>
            </button>

            {categories.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "relative z-10 inline-flex min-h-9 items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors duration-[var(--duration-fast)] cursor-pointer",
                    isSelected
                      ? "border-transparent text-foreground"
                      : "border-border-subtle bg-background-secondary/70 text-foreground-secondary hover:border-border-default hover:text-foreground",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-accent)] bg-surface shadow-[0_0_20px_-10px_rgba(135,87,255,0.6)]"
                    />
                  )}
                  <span>{category.shortLabel}</span>
                  <span className="font-mono text-[0.625rem] text-foreground-muted">
                    {category.skills.length}
                  </span>
                </button>
              );
            })}
          </div>
          <p role="status" aria-live="polite" className="sr-only">
            Showing {visibleCategories.length}{" "}
            {visibleCategories.length === 1 ? "skill category" : "skill categories"}.
          </p>
        </div>

        {/* Categorized Skills Grid */}
        <div className="mt-10 space-y-10">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, categoryIndex) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isCyan = category.accent === "cyan";

              return (
                <motion.section
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.42,
                    delay: categoryIndex * 0.04,
                    ease: EASE_CINEMATIC,
                  }}
                  className="relative overflow-hidden rounded-3xl border border-border-subtle bg-background-secondary/65 p-6 shadow-[var(--shadow-surface)] sm:p-8"
                >
                  {/* Top subtle domain hairline */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-0.5",
                      isCyan
                        ? "bg-gradient-to-r from-accent-secondary/75 via-accent-secondary/20 to-transparent"
                        : "bg-gradient-to-r from-accent-primary/75 via-accent-primary/20 to-transparent",
                    )}
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border",
                          isCyan
                            ? "border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                            : "border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover",
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <div className="space-y-1">
                        <Heading as="h2" size="h2" className="text-xl sm:text-2xl">
                          {category.title}
                        </Heading>
                        <Text variant="secondary" className="text-sm">
                          {category.description}
                        </Text>
                      </div>
                    </div>

                    <Badge
                      variant={isCyan ? "cyan" : "violet"}
                      className="self-start sm:self-center font-mono"
                    >
                      {category.skills.length}{" "}
                      {category.skills.length === 1 ? "skill" : "skills"}
                    </Badge>
                  </div>

                  <ul
                    aria-label={category.title}
                    className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {category.skills.map((skill) => (
                      <motion.li
                        key={skill.id}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2, ease: EASE_CINEMATIC }}
                        className="h-full"
                      >
                        <article
                          className={cn(
                            "group flex h-full flex-col justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 transition-[border-color,background-color,box-shadow] duration-300 hover:bg-surface-elevated",
                            isCyan
                              ? "hover:border-[var(--border-accent-cyan)] hover:shadow-[var(--glow-cyan)]"
                              : "hover:border-[var(--border-accent)] hover:shadow-[var(--glow-violet)]",
                          )}
                        >
                          <div className="space-y-2">
                            <Heading as="h3" size="h3" className="text-base font-semibold">
                              {skill.name}
                            </Heading>
                            <Text variant="secondary" className="text-sm">
                              {skill.context}
                            </Text>
                          </div>

                          <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-3.5 text-xs">
                            <span className="truncate font-mono text-[0.6875rem] text-foreground-muted">
                              {skill.source}
                            </span>

                            {skill.linkedRoute && (
                              <Link
                                href={skill.linkedRoute}
                                className={cn(
                                  "inline-flex min-h-8 shrink-0 items-center gap-1 py-1 font-medium transition-colors",
                                  isCyan
                                    ? "text-accent-secondary hover:text-foreground"
                                    : "text-accent-primary-hover hover:text-foreground",
                                )}
                              >
                                <span>Context</span>
                                <span className="sr-only">
                                  {" "}
                                  for {skill.name}
                                </span>
                                <ArrowUpRight
                                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                          </div>
                        </article>
                      </motion.li>
                    ))}
                  </ul>
                </motion.section>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Cross-page Narrative Continuation */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/65 px-6 py-5">
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              See these skills applied in practice
            </p>
            <p className="text-sm text-foreground-secondary">
              Explore detailed project case studies or verified journey
              milestones.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href="/projects"
              variant="primary"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              View Projects
            </ButtonLink>
            <ButtonLink href="/achievements" variant="secondary">
              View Achievements
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

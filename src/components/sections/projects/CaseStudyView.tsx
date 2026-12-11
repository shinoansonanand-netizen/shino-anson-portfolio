"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Cpu,
  ExternalLink,
  GitBranch,
  Info,
  Layers3,
  Lightbulb,
  Palette,
  Target,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/navigation/SectionNav";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import type { ProjectCaseStudy } from "@/data/projects";
import { cn } from "@/lib/cn";
import { ProjectGallery } from "./ProjectGallery";

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

const CASE_STUDY_SECTIONS: readonly SectionNavItem[] = [
  { id: "case-overview", label: "Overview" },
  { id: "case-visuals", label: "Visual Previews" },
  { id: "case-problem", label: "Problem & Goals" },
  { id: "case-architecture", label: "Architecture" },
  { id: "case-features", label: "Features & Learnings" },
];

export interface CaseStudyViewProps {
  readonly project: ProjectCaseStudy;
  readonly previousProject: ProjectCaseStudy;
  readonly nextProject: ProjectCaseStudy;
}

export function CaseStudyView({
  project,
  previousProject,
  nextProject,
}: CaseStudyViewProps) {
  const archSectionRef = useRef<HTMLDivElement | null>(null);
  const archProgressRef = useRef<HTMLDivElement | null>(null);

  // Subtle GSAP ScrollTrigger progress rail on the architecture layers
  useEffect(() => {
    if (!archSectionRef.current || !archProgressRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        archProgressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: archSectionRef.current,
            start: "top 80%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        },
      );
    });

    return () => mm.revert();
  }, [project.slug]);

  const implementedCapabilities = project.capabilityStatus?.filter(
    (c) => c.state === "implemented",
  );
  const plannedCapabilities = project.capabilityStatus?.filter(
    (c) => c.state === "planned",
  );

  return (
    <>
      <SectionNav
        items={CASE_STUDY_SECTIONS}
        label={`${project.name} case study sections`}
      />

      {/* 1. CASE STUDY HERO & INTRODUCTION */}
      <section
        id="case-overview"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] py-12 sm:py-16 focus:outline-none"
      >
        <Container>
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex min-h-10 items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-foreground-secondary transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>{project.category}</Eyebrow>
                <Badge variant="cyan">{project.statusLabel}</Badge>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, ease: EASE_CINEMATIC }}
                className="font-display text-[length:clamp(2.1rem,1.4rem+2.8vw,3.9rem)] leading-[1.06] font-bold tracking-[-0.03em] text-foreground"
              >
                {project.name}
              </motion.h1>

              <Text variant="lead" className="max-w-[62ch]">
                {project.introduction}
              </Text>

              {/* Verified Scope Clarification Note (when present) */}
              {project.scopeNote && (
                <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)]/55 px-4 py-3.5 text-sm text-foreground">
                  <Info
                    className="mt-0.5 size-4 shrink-0 text-accent-secondary"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed text-foreground-secondary">
                    {project.scopeNote}
                  </p>
                </div>
              )}
            </div>

            {/* Right Companion + Configurable Metadata Box */}
            <div className="space-y-4 lg:col-span-4 lg:flex lg:flex-col lg:items-end">
              <MiniShinoCompanion message="Curious about how I built this?" />

              <div className="w-full rounded-2xl border border-border-subtle bg-surface/85 p-4 text-xs">
                <dl className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="font-mono uppercase text-foreground-muted">
                      Status
                    </dt>
                    <dd className="font-medium text-foreground">
                      {project.statusLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-2.5">
                    <dt className="font-mono uppercase text-foreground-muted">
                      Links
                    </dt>
                    <dd className="flex items-center gap-3">
                      {project.repositoryUrl ? (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent-secondary hover:underline"
                        >
                          <GitBranch className="size-3" aria-hidden="true" />
                          <span>Repo</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent-primary-hover hover:underline"
                        >
                          <ExternalLink className="size-3" aria-hidden="true" />
                          <span>Live</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : null}
                      {!project.repositoryUrl && !project.liveUrl && (
                        <span className="font-mono text-foreground-muted">
                          Configurable
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Optional Brand Identity Palette (e.g. Cognova) */}
          {project.brandPalette && (
            <div className="mt-8 rounded-2xl border border-border-subtle bg-surface/75 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Palette
                    className="size-4 text-accent-primary-hover"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs tracking-[0.1em] uppercase text-foreground-secondary">
                    {project.name} Brand Palette
                  </span>
                </div>
                <ul className="flex flex-wrap items-center gap-3">
                  {project.brandPalette.map((swatch) => (
                    <li
                      key={swatch.hex}
                      className="flex items-center gap-2 rounded-full border border-border-default bg-background-secondary px-3 py-1.5"
                    >
                      <span
                        aria-hidden="true"
                        className="size-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="text-xs font-medium text-foreground">
                        {swatch.name}
                      </span>
                      <span className="font-mono text-[0.6875rem] text-foreground-muted">
                        {swatch.hex}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 2. CONCEPTUAL VISUAL PREVIEWS GALLERY */}
      <section
        id="case-visuals"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
      >
        <Container>
          <div className="mb-8 max-w-2xl space-y-2.5">
            <Eyebrow accent="cyan">Visual Showcase</Eyebrow>
            <Heading as="h2" size="h2">
              Conceptual Previews &amp; Architecture Views
            </Heading>
            <Text variant="secondary">
              Interactive conceptual UI mockups illustrating {project.name}
              &apos;s interface hierarchy and system design. Actual application
              screenshots can be dropped into{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">
                public/projects/
              </code>{" "}
              and referenced in{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">
                src/data/projects.ts
              </code>
              .
            </Text>
          </div>

          <ProjectGallery
            slides={project.gallery}
            projectName={project.name}
          />
        </Container>
      </section>

      {/* 3. PROBLEM / MOTIVATION & OBJECTIVES */}
      <section
        id="case-problem"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
      >
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, ease: EASE_CINEMATIC }}
              className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] sm:p-8 lg:col-span-5"
            >
              <div className="flex items-center gap-2.5">
                <Lightbulb
                  className="size-5 text-accent-primary-hover"
                  aria-hidden="true"
                />
                <Eyebrow>Problem &amp; Motivation</Eyebrow>
              </div>
              <Heading as="h2" size="h2">
                Why This Was Built
              </Heading>
              <Text variant="secondary" className="text-sm sm:text-base">
                {project.problem}
              </Text>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: 0.08, ease: EASE_CINEMATIC }}
              className="space-y-5 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] sm:p-8 lg:col-span-7"
            >
              <div className="flex items-center gap-2.5">
                <Target
                  className="size-5 text-accent-secondary"
                  aria-hidden="true"
                />
                <Eyebrow accent="cyan">Project Objectives</Eyebrow>
              </div>
              <Heading as="h2" size="h2">
                Core Engineering Goals
              </Heading>
              <ol className="space-y-3">
                {project.objectives.map((objective, idx) => (
                  <li
                    key={objective}
                    className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-background-secondary/75 p-4"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] font-mono text-xs font-semibold text-accent-primary-hover">
                      0{idx + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground-secondary">
                      {objective}
                    </span>
                  </li>
                ))}
              </ol>
            </motion.article>
          </div>
        </Container>
      </section>

      {/* 4. SOLUTION, IMPLEMENTATION & TECHNICAL ARCHITECTURE */}
      <section
        id="case-architecture"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
      >
        <Container>
          <div ref={archSectionRef} className="space-y-10">
            <div className="max-w-3xl space-y-4">
              <Eyebrow>Solution &amp; Technical Architecture</Eyebrow>
              <Heading as="h2" size="h1">
                HOW {project.name.toUpperCase()} IS STRUCTURED.
              </Heading>
              <Text variant="lead">{project.solution}</Text>
              <Text variant="secondary">{project.architectureOverview}</Text>
            </div>

            {/* GSAP Scroll Progress Rail */}
            <div
              aria-hidden="true"
              className="relative h-1 w-full overflow-hidden rounded-full bg-border-subtle"
            >
              <div
                ref={archProgressRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-primary"
              />
            </div>

            {/* Layered Architecture Breakdown */}
            <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {project.architectureLayers.map((layer, index) => (
                <motion.li
                  key={layer.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                  whileHover={{ y: -4 }}
                  className="h-full"
                >
                  <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-accent-secondary">
                          {layer.layer}
                        </span>
                        <span className="font-mono text-xs text-foreground-muted">
                          L0{index + 1}
                        </span>
                      </div>
                      <Heading as="h3" size="h3" className="font-semibold">
                        {layer.title}
                      </Heading>
                      <Text variant="secondary" className="text-sm">
                        {layer.description}
                      </Text>
                    </div>

                    <ul className="flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                      {layer.components.map((componentName) => (
                        <li key={componentName}>
                          <Badge variant="neutral">{componentName}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* Conditional Capability Status Breakdown (Event Media Control System) */}
            {implementedCapabilities && plannedCapabilities && (
              <div className="rounded-3xl border border-border-default bg-background-secondary/85 p-6 sm:p-8">
                <div className="mb-6 space-y-2">
                  <Eyebrow accent="cyan">Implementation Scope</Eyebrow>
                  <Heading as="h3" size="h2">
                    Implemented Capabilities vs. Planned Architecture
                  </Heading>
                  <Text variant="secondary" className="text-sm">
                    Clearly separating core foundations currently defined from
                    planned engineering milestones not yet claimed as
                    production-ready.
                  </Text>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="space-y-3 rounded-2xl border border-[var(--border-accent)] bg-surface/85 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CheckCircle2
                        className="size-4 text-accent-primary-hover"
                        aria-hidden="true"
                      />
                      <span>Implemented / Core Foundation</span>
                    </div>
                    <ul className="space-y-3">
                      {implementedCapabilities.map((item) => (
                        <li
                          key={item.title}
                          className="rounded-xl border border-border-subtle bg-background-secondary/75 p-4"
                        >
                          <p className="text-sm font-medium text-foreground">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-[var(--border-accent-cyan)] bg-surface/85 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Clock3
                        className="size-4 text-accent-secondary"
                        aria-hidden="true"
                      />
                      <span>Planned Architecture</span>
                    </div>
                    <ul className="space-y-3">
                      {plannedCapabilities.map((item) => (
                        <li
                          key={item.title}
                          className="rounded-xl border border-border-subtle bg-background-secondary/75 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-medium text-foreground">
                              {item.title}
                            </p>
                            <Badge variant="cyan" className="text-[0.625rem]">
                              Planned
                            </Badge>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 5. TECHNOLOGIES, KEY FEATURES & CHALLENGES / LEARNINGS */}
      <section
        id="case-features"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] pb-24 focus:outline-none sm:pb-28"
      >
        <Container className="space-y-12">
          {/* Verified Technologies Used */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <Cpu
                className="size-5 text-accent-secondary"
                aria-hidden="true"
              />
              <Eyebrow accent="cyan">Technologies &amp; Architecture Stack</Eyebrow>
            </div>
            <Heading as="h2" size="h2">
              Verified Stack &amp; Core Components
            </Heading>
            <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {project.technologies.map((tech) => (
                <li
                  key={tech.name}
                  className="rounded-2xl border border-border-subtle bg-surface p-4 transition-[border-color] duration-200 hover:border-[var(--border-accent)]"
                >
                  <p className="font-display text-sm font-semibold text-foreground">
                    {tech.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
                    {tech.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Features + Challenges & Learnings */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
            <div className="space-y-5 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <Layers3
                  className="size-5 text-accent-primary-hover"
                  aria-hidden="true"
                />
                <Eyebrow>Key Features</Eyebrow>
              </div>
              <Heading as="h2" size="h3" className="text-xl font-semibold">
                Core Capabilities
              </Heading>
              <ul className="space-y-3">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-accent-primary-hover"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] sm:p-8 lg:col-span-6">
              <Eyebrow accent="cyan">Challenges &amp; Learnings</Eyebrow>
              <Heading as="h2" size="h3" className="text-xl font-semibold">
                Engineering Takeaways
              </Heading>
              <div className="space-y-4">
                {project.challengesAndLearnings.map((item) => (
                  <div
                    key={item.challenge}
                    className="space-y-2.5 rounded-xl border border-border-subtle bg-background-secondary/80 p-4"
                  >
                    <div>
                      <p className="font-mono text-[0.625rem] tracking-[0.1em] uppercase text-accent-primary-hover">
                        Challenge
                      </p>
                      <p className="mt-1 text-sm text-foreground">
                        {item.challenge}
                      </p>
                    </div>
                    <div className="border-t border-border-subtle pt-2.5">
                      <p className="font-mono text-[0.625rem] tracking-[0.1em] uppercase text-accent-secondary">
                        Learning
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground-secondary">
                        {item.learning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Previous & Next Project Navigation */}
          <nav
            aria-label="Other case studies"
            className="border-t border-border-subtle pt-10"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href={`/projects/${previousProject.slug}`}
                className={cn(
                  "group flex flex-col gap-2 rounded-2xl border border-border-subtle bg-surface p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)]",
                )}
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-foreground-muted">
                  <ArrowLeft
                    className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  <span>Previous Project</span>
                </span>
                <span className="font-display text-lg font-semibold text-foreground">
                  {previousProject.name}
                </span>
                <span className="text-xs text-foreground-secondary">
                  {previousProject.summary}
                </span>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col items-start gap-2 rounded-2xl border border-border-subtle bg-surface p-6 transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent-cyan)] hover:bg-surface-elevated hover:shadow-[var(--glow-cyan)] sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-foreground-muted">
                  <span>Next Project</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display text-lg font-semibold text-foreground">
                  {nextProject.name}
                </span>
                <span className="text-xs text-foreground-secondary">
                  {nextProject.summary}
                </span>
              </Link>
            </div>

            <div className="mt-6 flex justify-center">
              <ButtonLink
                href="/projects"
                variant="outline"
                leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
              >
                Back to All Projects
              </ButtonLink>
            </div>
          </nav>
        </Container>
      </section>
    </>
  );
}

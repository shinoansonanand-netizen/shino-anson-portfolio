"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CalendarClock,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mic,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/navigation/SectionNav";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import type { AchievementCategory } from "@/data/types";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

type MilestoneFilter = "all" | AchievementCategory;

const FILTER_OPTIONS: readonly {
  readonly key: MilestoneFilter;
  readonly label: string;
}[] = [
  { key: "all", label: "All Milestones" },
  { key: "leadership", label: "Leadership" },
  { key: "industry", label: "Industry" },
  { key: "engineering", label: "Engineering" },
  { key: "academic", label: "Academic" },
];

const CATEGORY_ICONS: Record<AchievementCategory, typeof Mic> = {
  leadership: Mic,
  industry: BriefcaseBusiness,
  engineering: Layers3,
  academic: GraduationCap,
};

const ACHIEVEMENTS_SECTIONS: readonly SectionNavItem[] = [
  { id: "achievements-overview", label: "Overview" },
  { id: "verified-milestones", label: "Milestones" },
  { id: "speaking-spotlight", label: "Toastmasters" },
];

export function AchievementsShowcaseSection() {
  const [filter, setFilter] = useState<MilestoneFilter>("all");
  const photoWrapperRef = useRef<HTMLDivElement | null>(null);
  const photoParallaxRef = useRef<HTMLDivElement | null>(null);
  const railSectionRef = useRef<HTMLDivElement | null>(null);
  const railProgressRef = useRef<HTMLDivElement | null>(null);

  const availableFilterOptions = FILTER_OPTIONS.filter(
    (option) =>
      option.key === "all" ||
      profileConfig.achievements.some((item) => item.category === option.key),
  );

  const visibleMilestones =
    filter === "all"
      ? profileConfig.achievements
      : profileConfig.achievements.filter((item) => item.category === filter);

  // Subtle GSAP parallax & milestone rail progress (strictly gated on reduced motion)
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (photoWrapperRef.current && photoParallaxRef.current) {
        gsap.to(photoParallaxRef.current, {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: photoWrapperRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }

      if (railSectionRef.current && railProgressRef.current) {
        gsap.fromTo(
          railProgressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: railSectionRef.current,
              start: "top 80%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          },
        );
      }
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [filter]);

  const { speaking } = profileConfig.media;
  const { leadership, certifications } = profileConfig;

  return (
    <>
      <SectionNav
        items={ACHIEVEMENTS_SECTIONS}
        label="Achievements page sections"
      />

      {/* 1. EDITORIAL HERO & SPEAKING SPOTLIGHT */}
      <section
        id="achievements-overview"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] overflow-x-clip py-12 sm:py-16 lg:py-20 focus:outline-none"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Introduction */}
            <div className="space-y-6 lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
              >
                <Eyebrow accent="cyan">Milestones &amp; Recognition</Eyebrow>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.06, ease: EASE_CINEMATIC }}
                className="font-display text-[length:clamp(2.1rem,1.4rem+2.8vw,3.95rem)] leading-[1.06] font-bold tracking-[-0.03em] text-foreground"
              >
                MILESTONES ALONG{" "}
                <span className="text-gradient-violet">THE JOURNEY.</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.14, ease: EASE_CINEMATIC }}
              >
                <Text variant="lead" className="max-w-[58ch]">
                  A transparent record of verified academic steps, Toastmasters
                  charter leadership, early industry roles, and software builds
                  that mark steady growth.
                </Text>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: EASE_CINEMATIC }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <MiniShinoCompanion
                  accent="cyan"
                  message="Milestones built step by step!"
                />
                <ButtonLink
                  href="/experience"
                  variant="secondary"
                  rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
                >
                  Full Timeline
                </ButtonLink>
              </motion.div>
            </div>

            {/* Right Framed Public Speaking Stage Spotlight */}
            <div
              ref={photoWrapperRef}
              className="relative mx-auto w-full max-w-[27rem] lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 rounded-[2rem] opacity-65"
                style={{
                  background:
                    "radial-gradient(circle at 68% 25%, rgba(56, 189, 248, 0.24), transparent 56%), radial-gradient(circle at 25% 78%, rgba(135, 87, 255, 0.26), transparent 58%)",
                }}
              />

              <div ref={photoParallaxRef} className="relative">
                <motion.figure
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.62, delay: 0.12, ease: EASE_CINEMATIC }}
                  className="group overflow-hidden rounded-[1.75rem] border border-[var(--border-accent-cyan)] bg-background-secondary p-3 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.9)]"
                >
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[1.25rem] border border-border-subtle bg-background">
                    <Image
                      src={speaking.src}
                      alt={speaking.alt}
                      width={speaking.width}
                      height={speaking.height}
                      preload
                      fetchPriority="high"
                      quality={90}
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 430px"
                      className="h-full w-full object-cover object-[50%_72%] transition-transform duration-700 ease-[var(--ease-cinematic)] group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
                    />
                    <div className="absolute inset-x-3.5 bottom-3.5">
                      <Badge variant="cyan" className="backdrop-blur-md">
                        <Mic className="size-3" aria-hidden="true" />
                        <span>Charter Member</span>
                      </Badge>
                    </div>
                  </div>

                  <figcaption className="mt-3 rounded-xl border border-border-subtle bg-surface/85 px-4 py-3">
                    <p className="font-display text-sm font-semibold text-foreground">
                      {leadership.clubName}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-foreground-secondary">
                      October 2025 to Present
                    </p>
                  </figcaption>
                </motion.figure>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. INTERACTIVE VERIFIED MILESTONES GRID */}
      <section
        id="verified-milestones"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
      >
        <Container>
          <div ref={railSectionRef} className="space-y-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-3">
                <Eyebrow>Verified Milestones</Eyebrow>
                <Heading as="h2" size="h1">
                  KEY STEPS &amp; CONTRIBUTIONS.
                </Heading>
                <Text variant="secondary">
                  Only verified leadership roles, academic progress, and
                  industry positions are listed here.
                </Text>
              </div>

              {/* Filter Bar */}
              <div
                role="group"
                aria-label="Filter verified milestones by category"
                className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border-subtle bg-background-secondary/80 p-1"
              >
                {availableFilterOptions.map((option) => {
                  const isSelected = filter === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setFilter(option.key)}
                      className={cn(
                        "relative z-10 inline-flex min-h-9 items-center rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors duration-[var(--duration-fast)] cursor-pointer",
                        isSelected
                          ? "text-foreground"
                          : "text-foreground-secondary hover:text-foreground",
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="achievements-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-accent)] bg-surface shadow-[0_0_20px_-10px_rgba(135,87,255,0.6)]"
                        />
                      )}
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
              <p role="status" aria-live="polite" className="sr-only">
                Showing {visibleMilestones.length}{" "}
                {visibleMilestones.length === 1 ? "milestone" : "milestones"}.
              </p>
            </div>

            {/* GSAP Scroll Progress Rail */}
            <div
              aria-hidden="true"
              className="relative h-1 w-full overflow-hidden rounded-full bg-border-subtle"
            >
              <div
                ref={railProgressRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-accent-secondary via-accent-primary to-accent-secondary"
              />
            </div>

            {/* Milestones Grid */}
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visibleMilestones.map((item, index) => {
                  const Icon = CATEGORY_ICONS[item.category];
                  const isCyan =
                    item.category === "leadership" ||
                    item.category === "academic";

                  return (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: 0.42,
                        delay: index * 0.05,
                        ease: EASE_CINEMATIC,
                      }}
                      whileHover={{ y: -4 }}
                      className="h-full"
                    >
                      <article
                        className={cn(
                          "group relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:bg-surface-elevated sm:p-7",
                          isCyan
                            ? "hover:border-[var(--border-accent-cyan)] hover:shadow-[var(--glow-cyan)]"
                            : "hover:border-[var(--border-accent)] hover:shadow-[var(--glow-violet)]",
                        )}
                      >
                        <div
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-0 top-0 h-0.5 opacity-65 transition-opacity duration-300 group-hover:opacity-100",
                            isCyan
                              ? "bg-gradient-to-r from-accent-secondary/80 to-transparent"
                              : "bg-gradient-to-r from-accent-primary/80 to-transparent",
                          )}
                        />

                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <div className="flex items-center gap-2.5">
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "flex size-9 items-center justify-center rounded-xl border",
                                  isCyan
                                    ? "border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                                    : "border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover",
                                )}
                              >
                                <Icon className="size-4" />
                              </span>
                              <Badge variant={isCyan ? "cyan" : "violet"}>
                                {item.badgeLabel}
                              </Badge>
                            </div>

                            {item.period && (
                              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground-secondary">
                                <CalendarClock
                                  className="size-3.5 text-foreground-muted"
                                  aria-hidden="true"
                                />
                                <span>{item.period}</span>
                              </span>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <Heading as="h3" size="h3" className="text-lg font-semibold">
                              {item.title}
                            </Heading>
                            <p className="text-xs font-medium text-foreground-secondary">
                              {item.organization}
                            </p>
                          </div>

                          <Text variant="secondary" className="text-sm">
                            {item.summary}
                          </Text>
                        </div>

                        <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs">
                          <span className="font-mono text-[0.6875rem] text-foreground-muted">
                            {item.sourceNote}
                          </span>

                          {item.linkedRoute && (
                            <Link
                              href={item.linkedRoute}
                              className={cn(
                                "inline-flex min-h-8 shrink-0 items-center gap-1 py-1 font-medium transition-colors",
                                isCyan
                                  ? "text-accent-secondary hover:text-foreground"
                                  : "text-accent-primary-hover hover:text-foreground",
                              )}
                            >
                              <span>Explore</span>
                              <span className="sr-only"> — {item.title}</span>
                              <ArrowUpRight
                                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                        </div>
                      </article>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </div>
        </Container>
      </section>

      {/* 3. TOASTMASTERS LEADERSHIP & COMMUNICATION SPOTLIGHT */}
      <section
        id="speaking-spotlight"
        tabIndex={-1}
        className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] pb-24 focus:outline-none sm:pb-28"
      >
        <Container className="space-y-12">
          <div className="rounded-3xl border border-[var(--border-accent-cyan)]/45 bg-background-secondary/80 p-6 shadow-[var(--shadow-surface)] sm:p-10">
            <div className="max-w-2xl space-y-3">
              <Eyebrow accent="cyan">Toastmasters Involvement</Eyebrow>
              <Heading as="h2" size="h2">
                {leadership.clubName}
              </Heading>
              <Text variant="secondary">{leadership.summary}</Text>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {leadership.highlights.map((highlight) => (
                <li
                  key={highlight.id}
                  className="rounded-2xl border border-border-subtle bg-surface p-5 transition-[border-color] duration-200 hover:border-[var(--border-accent-cyan)]"
                >
                  <p className="font-display text-sm font-semibold text-foreground">
                    {highlight.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-foreground-secondary">
                    {highlight.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Conditional Verified Certifications (rendered ONLY when verified entries exist) */}
          {certifications.length > 0 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Eyebrow>Verified Certifications</Eyebrow>
                <Heading as="h2" size="h2">
                  Certifications &amp; Credentials
                </Heading>
              </div>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5"
                  >
                    <div className="flex items-start gap-3">
                      <Award
                        className="mt-0.5 size-5 shrink-0 text-accent-primary-hover"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-sm font-semibold text-foreground">
                          {cert.name}
                        </p>
                        <p className="text-xs text-foreground-secondary">
                          {cert.issuer}
                          {cert.date ? ` · ${cert.date}` : ""}
                        </p>
                      </div>
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent-secondary hover:underline"
                      >
                        <span>Verify</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Narrative Continuation */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/65 px-6 py-5">
            <div>
              <p className="font-display text-base font-semibold text-foreground">
                Ready to connect or explore more?
              </p>
              <p className="text-sm text-foreground-secondary">
                Browse my technical skills, view detailed case studies, or start
                a conversation.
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
                Explore Skills
              </ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                View Projects
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

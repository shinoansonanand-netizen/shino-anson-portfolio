"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarClock,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

type FilterKey = "all" | "internship" | "professional";

const FILTER_OPTIONS: readonly { readonly key: FilterKey; readonly label: string }[] = [
  { key: "all", label: "All Experience" },
  { key: "internship", label: "Internships" },
  { key: "professional", label: "Professional Roles" },
];

export function ExperienceTimelineSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const spineProgressRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterKey>("all");

  const filteredEntries =
    filter === "all"
      ? profileConfig.experience
      : profileConfig.experience.filter((entry) => entry.category === filter);

  // GSAP ScrollTrigger vertical progress spine (gated strictly on reduced motion)
  useEffect(() => {
    if (!timelineRef.current || !spineProgressRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        spineProgressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 76%",
            end: "bottom 72%",
            scrub: 0.6,
          },
        },
      );
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
    };
  }, [filter]);

  return (
    <section
      id="professional-timeline"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>Internships &amp; Professional Experience</Eyebrow>
            <Heading as="h2" size="h1">
              INTERNSHIPS &amp; WORK EXPERIENCE.
            </Heading>
            <Text variant="secondary">
              Internships and professional experience across organizations.
            </Text>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter internship and professional experience"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-border-subtle bg-background-secondary/80 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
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
                      layoutId="experience-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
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
            Showing {filteredEntries.length}{" "}
            {filteredEntries.length === 1 ? "experience entry" : "experience entries"}.
          </p>
        </div>

        {/* Violet-Accented Vertical Timeline (visually distinct from Leadership) */}
        {filteredEntries.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-border-subtle bg-surface p-8 text-center">
            <p className="font-display text-base font-semibold text-foreground">
              No experience entries match this filter.
            </p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="mt-4 inline-flex min-h-10 items-center rounded-xl border border-border-default bg-background-secondary px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-[var(--border-accent)] cursor-pointer"
            >
              Show All Experience
            </button>
          </div>
        ) : (
        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
          {/* Static Track Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 rounded-full bg-border-subtle sm:left-4"
          />
          {/* Animated Luminous Violet Progress Spine */}
          <div
            ref={spineProgressRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 origin-top rounded-full bg-gradient-to-b from-accent-primary via-accent-primary-hover to-accent-primary/40 sm:left-4"
          />

          <ol className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredEntries.map((entry, index) => {
                const isInternship = entry.category === "internship";
                const isCurrent = entry.period.toLowerCase().includes("present");
                const Icon = isInternship ? BriefcaseBusiness : BarChart3;

                return (
                  <motion.li
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.05,
                      ease: EASE_CINEMATIC,
                    }}
                    className="relative"
                  >
                    {/* Violet Timeline Node Marker */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-6 flex size-7 items-center justify-center rounded-full border-2 border-accent-primary bg-background text-accent-primary-hover shadow-[0_0_20px_-4px_rgba(135,87,255,0.7)] sm:-left-12 sm:size-8"
                    >
                      <Icon className="size-3.5" />
                    </span>

                    {/* Editorial Experience Card */}
                    <motion.article
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.22, ease: EASE_CINEMATIC }}
                      className="group rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent)] hover:bg-surface-elevated hover:shadow-[var(--glow-violet)] sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="violet">
                            {isInternship
                              ? "Internship"
                              : "Professional Experience"}
                          </Badge>
                          {isCurrent && (
                            <Badge variant="neutral">
                              <span
                                aria-hidden="true"
                                className="size-1.5 rounded-full bg-accent-primary"
                              />
                              <span>Present</span>
                            </Badge>
                          )}
                        </div>
                        <span className="font-mono text-xs text-foreground-muted">
                          0{index + 1}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="space-y-1">
                          <Heading as="h3" size="h2" className="text-xl sm:text-2xl">
                            {entry.organization}
                          </Heading>
                          <p className="font-display text-base font-medium text-accent-primary-hover">
                            {entry.role}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-foreground-secondary">
                          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-background-secondary/80 px-3 py-1.5 font-mono">
                            <CalendarClock
                              className="size-3.5 text-accent-primary-hover"
                              aria-hidden="true"
                            />
                            <span>{entry.period}</span>
                          </span>

                          {entry.location && (
                            <span className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-background-secondary/80 px-3 py-1.5 font-mono">
                              <MapPin
                                className="size-3.5 text-accent-secondary"
                                aria-hidden="true"
                              />
                              <span>{entry.location}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Optional verified summary if later configured */}
                      {entry.summary && (
                        <Text
                          variant="secondary"
                          className="mt-4 max-w-[66ch] border-t border-border-subtle pt-4"
                        >
                          {entry.summary}
                        </Text>
                      )}

                      {/* Optional verified highlights if later configured */}
                      {entry.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-sm text-foreground-secondary">
                          {entry.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-primary"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Optional verified tags / route link */}
                      {(entry.tags.length > 0 || entry.linkedRoute) && (
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
                          {entry.tags.length > 0 && (
                            <ul
                              aria-label={`${entry.organization} tags`}
                              className="flex flex-wrap gap-2"
                            >
                              {entry.tags.map((tag) => (
                                <li key={tag}>
                                  <Badge variant="neutral">{tag}</Badge>
                                </li>
                              ))}
                            </ul>
                          )}

                          {entry.linkedRoute && (
                            <Link
                              href={entry.linkedRoute}
                              className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-accent-secondary transition-colors hover:text-foreground"
                            >
                              <span>View Built Projects</span>
                              <ArrowUpRight
                                className="size-4"
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                        </div>
                      )}
                    </motion.article>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        </div>
        )}
      </Container>
    </section>
  );
}

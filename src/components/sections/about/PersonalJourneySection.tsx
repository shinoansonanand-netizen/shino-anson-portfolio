"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Compass, Globe2, GraduationCap } from "lucide-react";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

const MILESTONE_ICONS = {
  kuwait: Globe2,
  nagercoil: Compass,
  chennai: GraduationCap,
  technology: Code2,
} as const;

export function PersonalJourneySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Subtle GSAP scroll progress bar across the visual journey rail
  useEffect(() => {
    if (!sectionRef.current || !progressBarRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="personal-journey"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 py-[var(--section-space)] focus:outline-none"
    >
      <Container>
        <div className="max-w-2xl space-y-3">
          <Eyebrow accent="cyan">Personal Journey</Eyebrow>
          <Heading as="h2" size="h1">
            PLACES &amp; PERSPECTIVES THAT SHAPED ME.
          </Heading>
          <Text variant="secondary">
            Every chapter — from childhood across borders to university life in
            Chennai — continues to influence how I learn, collaborate, and build
            technology.
          </Text>
        </div>

        {/* Visual Journey Route Track (desktop & tablet) */}
        <div
          aria-hidden="true"
          className="relative mt-10 hidden items-center justify-between px-6 md:flex"
        >
          <div className="absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-border-subtle" />
          <div
            ref={progressBarRef}
            className="absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 origin-left rounded-full bg-gradient-to-r from-accent-secondary via-accent-primary to-accent-secondary"
          />
          {profileConfig.journey.map((stop) => (
            <div
              key={stop.id}
              className="relative z-10 flex flex-col items-center gap-2 bg-background px-3"
            >
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border font-mono text-[0.6875rem] font-semibold",
                  stop.accent === "cyan"
                    ? "border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                    : "border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover",
                )}
              >
                {stop.step}
              </span>
              <span className="font-mono text-[0.6875rem] tracking-[0.06em] text-foreground-secondary">
                {stop.location}
              </span>
            </div>
          ))}
        </div>

        {/* Visual Storytelling Cards */}
        <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profileConfig.journey.map((milestone, index) => {
            const Icon =
              MILESTONE_ICONS[
                milestone.id as keyof typeof MILESTONE_ICONS
              ] ?? Compass;

            return (
              <motion.li
                key={milestone.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: EASE_CINEMATIC,
                }}
                whileHover={{ y: -5 }}
                className="h-full"
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:bg-surface-elevated",
                    milestone.accent === "cyan"
                      ? "hover:border-[var(--border-accent-cyan)] hover:shadow-[var(--glow-cyan)]"
                      : "hover:border-[var(--border-accent)] hover:shadow-[var(--glow-violet)]",
                  )}
                >
                  {/* Top accent bar */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-0.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100",
                      milestone.accent === "cyan"
                        ? "bg-gradient-to-r from-accent-secondary/80 to-transparent"
                        : "bg-gradient-to-r from-accent-primary/80 to-transparent",
                    )}
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-10 items-center justify-center rounded-xl border",
                          milestone.accent === "cyan"
                            ? "border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                            : "border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover",
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="font-mono text-xs text-foreground-muted">
                        {milestone.step}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p
                        className={cn(
                          "font-mono text-xs tracking-[0.08em] uppercase",
                          milestone.accent === "cyan"
                            ? "text-accent-secondary"
                            : "text-accent-primary-hover",
                        )}
                      >
                        {milestone.location}
                      </p>
                      <Heading as="h3" size="h3" className="font-semibold">
                        {milestone.title}
                      </Heading>
                    </div>

                    <Text variant="secondary" className="text-sm">
                      {milestone.summary}
                    </Text>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

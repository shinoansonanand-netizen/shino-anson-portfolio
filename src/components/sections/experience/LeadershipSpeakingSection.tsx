"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarClock,
  Megaphone,
  Mic,
  PenLine,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

function getLeadershipIcon(id: string) {
  if (id === "data-analytics-club-ads") return PenLine;
  if (id === "acmegrade-campus-ambassador") return Megaphone;
  return Mic;
}

export function LeadershipSpeakingSection() {
  const imageSectionRef = useRef<HTMLDivElement | null>(null);
  const imageParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!imageSectionRef.current || !imageParallaxRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(imageParallaxRef.current, {
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: imageSectionRef.current,
          start: "top 85%",
          end: "bottom top",
          scrub: 0.65,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const { speaking } = profileConfig.media;
  const { leadership } = profileConfig;

  return (
    <section
      id="leadership-communication"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] border-t border-border-subtle/70 bg-background-secondary/35 py-[var(--section-space)] pb-24 focus:outline-none sm:pb-28"
    >
      <Container>
        <div
          ref={imageSectionRef}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column — Image-Focused Stage Photography (Cyan Accent Surface) */}
          <div className="relative mx-auto w-full max-w-[29rem] lg:sticky lg:top-40 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[2rem] opacity-65"
              style={{
                background:
                  "radial-gradient(circle at 70% 28%, rgba(56, 189, 248, 0.24), transparent 56%), radial-gradient(circle at 24% 80%, rgba(135, 87, 255, 0.22), transparent 58%)",
              }}
            />

            <div ref={imageParallaxRef} className="relative">
              <motion.figure
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.62, ease: EASE_CINEMATIC }}
                className="group overflow-hidden rounded-[1.75rem] border border-[var(--border-accent-cyan)] bg-background-secondary p-3 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.9),0_0_32px_-16px_rgba(56,189,248,0.4)]"
              >
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.25rem] border border-border-subtle bg-background">
                  <Image
                    src={speaking.src}
                    alt={speaking.alt}
                    width={speaking.width}
                    height={speaking.height}
                    loading="lazy"
                    quality={90}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 460px"
                    className="h-full w-full object-cover object-[50%_72%] transition-transform duration-700 ease-[var(--ease-cinematic)] group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
                  />
                  <div className="absolute inset-x-3.5 bottom-3.5">
                    <Badge variant="cyan" className="backdrop-blur-md">
                      <Mic className="size-3" aria-hidden="true" />
                      <span>Charter Member · Toastmasters</span>
                    </Badge>
                  </div>
                </div>

                <figcaption className="mt-3 rounded-xl border border-border-subtle bg-surface/85 px-4 py-3">
                  <p className="font-display text-sm font-semibold text-foreground">
                    {leadership.clubName}
                  </p>
                  <p className="mt-0.5 text-xs text-foreground-secondary">
                    Public speaking, speech development, mentoring &amp;
                    newsletter responsibilities
                  </p>
                </figcaption>
              </motion.figure>
            </div>
          </div>

          {/* Right Column — Visually Distinct Cyan-Accented Leadership & Other Experience */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3">
              <Eyebrow accent="cyan">Leadership &amp; Other Experience</Eyebrow>
              <Heading as="h2" size="h1">
                LEADERSHIP, CLUBS &amp;{" "}
                <span className="text-gradient-violet">COMMUNITY.</span>
              </Heading>
              <Text variant="lead" className="max-w-[58ch]">
                Campus leadership, Toastmasters communication, writing, and
                ambassador roles distinct from technical internships.
              </Text>
            </div>

            {/* Verified Leadership & Other Experience Cards */}
            <ul
              aria-label="Leadership and other experience roles"
              className="space-y-4"
            >
              {leadership.roles.map((item, index) => {
                const Icon = getLeadershipIcon(item.id);
                const isCurrent = item.period.toLowerCase().includes("present");

                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.48,
                      delay: index * 0.07,
                      ease: EASE_CINEMATIC,
                    }}
                    whileHover={{ y: -3 }}
                  >
                    <article className="relative overflow-hidden rounded-2xl border border-[var(--border-accent-cyan)]/40 bg-surface p-6 shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[var(--border-accent-cyan)] hover:bg-surface-elevated hover:shadow-[var(--glow-cyan)]">
                      {/* Cyan top indicator bar differentiating Leadership from Violet Internships */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-accent-secondary/80 via-accent-secondary/30 to-transparent"
                      />

                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                          <span
                            aria-hidden="true"
                            className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] text-accent-secondary"
                          >
                            <Icon className="size-5" />
                          </span>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="cyan">
                                Leadership &amp; Activities
                              </Badge>
                              {isCurrent && (
                                <Badge variant="neutral">
                                  <span
                                    aria-hidden="true"
                                    className="size-1.5 rounded-full bg-accent-secondary"
                                  />
                                  <span>Present</span>
                                </Badge>
                              )}
                            </div>
                            <Heading as="h3" size="h3" className="pt-1 font-semibold">
                              {item.organization}
                            </Heading>
                            <p className="font-display text-sm font-medium text-accent-secondary">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0">
                          <span className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-background-secondary/80 px-3 py-1.5 font-mono text-xs text-foreground-secondary">
                            <CalendarClock
                              className="size-3.5 text-accent-secondary"
                              aria-hidden="true"
                            />
                            <span>{item.period}</span>
                          </span>
                        </div>
                      </div>

                      {item.summary && (
                        <Text
                          variant="secondary"
                          className="mt-4 border-t border-border-subtle pt-4 text-sm"
                        >
                          {item.summary}
                        </Text>
                      )}
                    </article>
                  </motion.li>
                );
              })}
            </ul>

            {/* Toastmasters Communication & Speaking Focus Strip */}
            <div className="rounded-2xl border border-border-subtle bg-background-secondary/80 p-5 sm:p-6">
              <p className="font-mono text-xs tracking-[0.1em] uppercase text-accent-secondary">
                Toastmasters Focus Areas
              </p>
              <Text variant="secondary" className="mt-2 text-sm">
                {leadership.summary}
              </Text>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {leadership.highlights.map((highlight) => (
                  <li
                    key={highlight.id}
                    className="rounded-xl border border-border-subtle bg-surface/80 px-3.5 py-2.5"
                  >
                    <p className="text-xs font-semibold text-foreground">
                      {highlight.title}
                    </p>
                    <p className="mt-0.5 text-xs text-foreground-secondary">
                      {highlight.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Cross-page Narrative Continuation */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface/60 px-6 py-5">
          <div>
            <p className="font-display text-base font-semibold text-foreground">
              Want to see the projects behind this journey?
            </p>
            <p className="text-sm text-foreground-secondary">
              Explore Cognova, LaptopCast, and Event Media Control System — or
              start a conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href="/projects"
              variant="primary"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Explore Projects
            </ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              About Shino
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Get in Touch
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

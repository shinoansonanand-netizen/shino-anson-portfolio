"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import type { PointerEvent } from "react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import { getButtonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MagneticCta } from "@/components/ui/MagneticCta";
import { Eyebrow, Text } from "@/components/ui/Typography";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function ContactHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  // Subtle pointer-responsive interactive signal visual on desktop
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 20, mass: 0.6 });

  const outerX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const outerY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const innerX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const innerY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const coreX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const coreY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="contact-overview"
      tabIndex={-1}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative scroll-mt-[var(--section-nav-offset,11.5rem)] overflow-x-clip py-14 sm:py-20 lg:py-24 focus:outline-none"
    >
      {/* Video-inspired subtle atmospheric gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 22% 24%, rgba(135, 87, 255, 0.16), transparent 64%), radial-gradient(ellipse 52% 48% at 82% 62%, rgba(56, 189, 248, 0.13), transparent 62%)",
        }}
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Finale Copy */}
          <div className="space-y-7 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
            >
              <Eyebrow accent="cyan">Final Chapter &middot; Contact</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: EASE_CINEMATIC }}
              className="font-display text-[length:clamp(1.875rem,1.25rem+3vw,4.25rem)] leading-[1.05] font-bold tracking-[-0.03em] text-foreground"
            >
              LET&apos;S BUILD
              <span className="mt-1 block">
                SOMETHING{" "}
                <span className="text-gradient-violet">MEANINGFUL.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.16, ease: EASE_CINEMATIC }}
            >
              <Text variant="lead" className="max-w-[56ch]">
                I&apos;m open to conversations about technology, software
                development, artificial intelligence, collaboration, and
                interesting projects worth exploring together.
              </Text>
            </motion.div>

            {/* Magnetic Primary CTA & Secondary Anchor */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.24, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticCta>
                <a
                  href="#contact-form"
                  className={getButtonClasses("primary", "lg")}
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </MagneticCta>

              <a
                href="#contact-channels"
                className={getButtonClasses("secondary", "lg")}
              >
                <span>Direct Channels</span>
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Contextual Mini Shino Greeting (reusing existing inline companion) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE_CINEMATIC }}
              className="pt-2"
            >
              <MiniShinoCompanion
                accent="violet"
                message="Have a project in mind? Let's talk!"
              />
            </motion.div>
          </div>

          {/* Right Column — Pointer-Responsive Abstract Developer Signal Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.16, ease: EASE_CINEMATIC }}
            className="relative mx-auto flex w-full max-w-[26rem] items-center justify-center lg:col-span-5"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-border-default bg-background-secondary/85 p-6 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.9),0_0_48px_-20px_rgba(135,87,255,0.4)]">
              {/* Background abstract SVG coordinate grid & concentric waves */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-0 size-full opacity-75"
              >
                <defs>
                  <radialGradient id="contact-orb-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8757FF" stopOpacity="0.45" />
                    <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#09090D" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="180" fill="url(#contact-orb-glow)" />
                <line
                  x1="200"
                  y1="24"
                  x2="200"
                  y2="376"
                  stroke="rgba(245,243,250,0.06)"
                  strokeWidth="1"
                />
                <line
                  x1="24"
                  y1="200"
                  x2="376"
                  y2="200"
                  stroke="rgba(245,243,250,0.06)"
                  strokeWidth="1"
                />
              </svg>

              {/* Outer pointer-reactive orbital ring */}
              <motion.div
                aria-hidden="true"
                style={
                  prefersReducedMotion ? undefined : { x: outerX, y: outerY }
                }
                className="pointer-events-none absolute inset-7 rounded-full border border-dashed border-border-default/80"
              >
                <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent-secondary shadow-[0_0_14px_rgba(56,189,248,0.9)]" />
                <span className="absolute right-6 bottom-6 size-2.5 rounded-full bg-accent-primary shadow-[0_0_14px_rgba(135,87,255,0.9)]" />
              </motion.div>

              {/* Middle counter-parallax orbital ring */}
              <motion.div
                aria-hidden="true"
                style={
                  prefersReducedMotion ? undefined : { x: innerX, y: innerY }
                }
                className="pointer-events-none absolute inset-16 rounded-full border border-[var(--border-accent)] bg-gradient-to-br from-accent-primary/10 via-transparent to-accent-secondary/10"
              >
                <span className="absolute bottom-3 left-6 size-2 rounded-full bg-foreground/80" />
              </motion.div>

              {/* Luminous interactive center core */}
              <motion.div
                style={prefersReducedMotion ? undefined : { x: coreX, y: coreY }}
                className="relative z-10 flex h-full flex-col items-center justify-center text-center"
              >
                <div className="animate-float-gentle flex size-24 flex-col items-center justify-center rounded-3xl border border-[var(--border-accent)] bg-surface/95 shadow-[0_0_38px_-8px_rgba(135,87,255,0.65)] backdrop-blur-md">
                  <Sparkles
                    className="size-7 text-accent-primary-hover"
                    aria-hidden="true"
                  />
                  <span className="mt-1 font-mono text-[0.625rem] tracking-[0.14em] uppercase text-accent-secondary">
                    Connect
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-border-subtle bg-background/85 px-4 py-2.5 backdrop-blur-md">
                  <p className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-foreground-muted">
                    Direct Channels
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    Email &middot; Phone &middot; LinkedIn
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

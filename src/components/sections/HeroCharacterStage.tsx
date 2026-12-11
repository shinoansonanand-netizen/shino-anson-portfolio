"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Sparkles, Terminal } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { profileConfig } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const INTERACTION_NOTES = [
  "Exploring AI, Data Science & interactive web systems.",
  "Turning raw ideas into crisp, thoughtful digital interfaces.",
  "Say hi to Mini Shino in the bottom-right corner to jump anywhere.",
] as const;

export function HeroCharacterStage() {
  const prefersReducedMotion = useReducedMotion();
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const parallaxCardRef = useRef<HTMLDivElement | null>(null);
  const topPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  // Mouse-responsive subtle movement (Framer Motion springs, GPU transform only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 20, mass: 0.5 });

  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  const panelShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const panelShiftY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // Subtle GSAP ScrollTrigger parallax (strictly skipped under reduced motion)
  useEffect(() => {
    if (!stageWrapperRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (parallaxCardRef.current) {
        gsap.to(parallaxCardRef.current, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: stageWrapperRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (topPanelRef.current) {
        gsap.to(topPanelRef.current, {
          y: -44,
          ease: "none",
          scrollTrigger: {
            trigger: stageWrapperRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      if (bottomPanelRef.current) {
        gsap.to(bottomPanelRef.current, {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: stageWrapperRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleInteract = () => {
    setClickCount((prev) => prev + 1);
    setPulseKey((prev) => prev + 1);
  };

  const activeNote =
    clickCount > 0
      ? INTERACTION_NOTES[(clickCount - 1) % INTERACTION_NOTES.length]
      : null;

  const { animeHero } = profileConfig.media;

  return (
    <div
      ref={stageWrapperRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[29rem] lg:max-w-[31rem] [perspective:1100px]"
    >
      {/* Atmospheric neon violet & electric blue studio halo */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-6 rounded-[2.25rem] transition-opacity duration-500",
          isHovered ? "opacity-95" : "opacity-65",
        )}
        style={{
          background:
            "radial-gradient(circle at 38% 30%, rgba(135, 87, 255, 0.34), transparent 58%), radial-gradient(circle at 75% 78%, rgba(56, 189, 248, 0.22), transparent 56%)",
        }}
      />

      {/* GSAP scroll-parallax container */}
      <div ref={parallaxCardRef} className="relative">
        {/* Framer Motion entrance + pointer-reactive tilt */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: shiftX,
                  y: shiftY,
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          className="animate-float-gentle relative"
        >
          {/* Main clickable interactive workspace showcase */}
          <motion.button
            type="button"
            onClick={handleInteract}
            whileTap={{ scale: 0.985 }}
            aria-label="Interact with Shino's developer showcase"
            className={cn(
              "group relative block w-full overflow-hidden rounded-[1.75rem] border bg-background-secondary p-3 text-left transition-[border-color,box-shadow] duration-300 cursor-pointer",
              isHovered
                ? "border-[var(--border-accent)] shadow-[0_26px_70px_-24px_rgba(0,0,0,0.9),0_0_40px_-10px_rgba(135,87,255,0.48)]"
                : "border-border-default shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]",
            )}
          >
            {/* Expanding click ripple aura */}
            <AnimatePresence>
              {pulseKey > 0 && !prefersReducedMotion && (
                <motion.span
                  key={pulseKey}
                  aria-hidden="true"
                  initial={{ opacity: 0.55, scale: 0.92 }}
                  animate={{ opacity: 0, scale: 1.06 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] border-2 border-accent-primary"
                />
              )}
            </AnimatePresence>

            {/* Inner 1:1 dark studio frame preserving shino-anime-hero.png aspect ratio */}
            <div className="relative aspect-square w-full overflow-hidden rounded-[1.25rem] border border-border-subtle bg-background">
              <Image
                src={animeHero.src}
                alt={animeHero.alt}
                width={animeHero.width}
                height={animeHero.height}
                quality={90}
                preload
                fetchPriority="high"
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 480px"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-cinematic)] group-hover:scale-[1.03]"
              />

              {/* Subtle violet/cyan rim blend preserving full artwork clarity */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 18% 18%, rgba(135,87,255,0.14), transparent 50%), linear-gradient(180deg, rgba(9,9,13,0) 76%, rgba(9,9,13,0.38) 100%)",
                }}
              />
            </div>

            {/* Integrated workspace footer bar below the 1:1 artwork */}
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface/85 px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex size-7 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-accent-primary-hover"
                >
                  <Terminal className="size-3.5" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold tracking-wide text-foreground">
                    {profileConfig.name}
                  </p>
                  <p className="font-mono text-[0.6875rem] text-foreground-secondary">
                    AI &amp; Data Science &middot; Developer
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-background-secondary px-2.5 py-1 font-mono text-[0.6875rem] text-accent-secondary">
                <Sparkles className="size-3" aria-hidden="true" />
                <span>Tap</span>
              </span>
            </div>
          </motion.button>

          {/* Floating Code Panel — Top Left (desktop & tablet) */}
          <div
            ref={topPanelRef}
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -top-5 -left-6 z-20"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: panelShiftX, y: panelShiftY }
              }
              className="rounded-xl border border-[var(--border-accent)] bg-background-secondary/92 px-3.5 py-2.5 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md"
            >
              <div className="mb-1.5 flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-accent-primary" />
                <span className="size-2 rounded-full bg-accent-secondary" />
                <span className="ml-1 font-mono text-[0.625rem] tracking-wider uppercase text-foreground-muted">
                  workspace.ts
                </span>
              </div>
              <pre className="font-mono text-[0.6875rem] leading-relaxed text-foreground-secondary">
                <code>
                  <span className="text-accent-primary-hover">const</span>{" "}
                  <span className="text-foreground">build</span> ={" "}
                  <span className="text-accent-secondary">&quot;ideas&quot;</span>
                  ;
                </code>
              </pre>
            </motion.div>
          </div>

          {/* Floating Tech Chip — Mid Right (desktop & tablet) */}
          <div
            ref={bottomPanelRef}
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute top-10 -right-5 z-20"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: shiftX, y: panelShiftY }
              }
              className="flex items-center gap-2 rounded-xl border border-[var(--border-accent-cyan)] bg-background-secondary/92 px-3 py-2 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md"
            >
              <Code2 className="size-3.5 text-accent-secondary" />
              <span className="font-mono text-[0.6875rem] text-foreground">
                Full-Stack &middot; AI
              </span>
            </motion.div>
          </div>

          {/* Click Interaction Feedback Pill */}
          <AnimatePresence mode="wait">
            {activeNote && (
              <motion.div
                key={clickCount}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-surface/95 px-3.5 py-2.5 text-xs text-foreground shadow-[var(--glow-violet)]"
              >
                <Sparkles
                  className="size-3.5 shrink-0 text-accent-primary-hover"
                  aria-hidden="true"
                />
                <span>{activeNote}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

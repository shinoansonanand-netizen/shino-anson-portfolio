"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function AboutHeroSection() {
  const visualWrapperRef = useRef<HTMLDivElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);
  const animeBadgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!visualWrapperRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (portraitParallaxRef.current) {
        gsap.to(portraitParallaxRef.current, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: visualWrapperRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (animeBadgeRef.current) {
        gsap.to(animeBadgeRef.current, {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: visualWrapperRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  const { portrait, animeHero } = profileConfig.media;

  return (
    <section
      id="about-overview"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] overflow-x-clip py-12 sm:py-16 lg:py-20 focus:outline-none"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Story Column */}
          <div className="space-y-7 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
            >
              <Eyebrow>About Shino Anson</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.06, ease: EASE_CINEMATIC }}
              className="font-display text-[length:clamp(2.1rem,1.4rem+2.8vw,3.9rem)] leading-[1.06] font-bold tracking-[-0.03em] text-foreground"
            >
              BEHIND THE CODE,
              <span className="mt-1 block">
                THERE&apos;S A{" "}
                <span className="text-gradient-violet">STORY.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.14, ease: EASE_CINEMATIC }}
            >
              <Text variant="lead" className="max-w-[58ch]">
                {profileConfig.aboutIntro}
              </Text>
            </motion.div>

            {/* Verified Interests */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_CINEMATIC }}
              className="space-y-3"
            >
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-foreground-muted">
                Areas of Focus
              </p>
              <ul aria-label="Interests" className="flex flex-wrap gap-2">
                {profileConfig.interests.map((interest, index) => (
                  <li key={interest}>
                    <Badge variant={index % 2 === 0 ? "violet" : "cyan"}>
                      {interest}
                    </Badge>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contextual Mini Shino Companion + Quick Action */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MiniShinoCompanion message="Let me tell you my story!" />
              <ButtonLink
                href="/experience"
                variant="secondary"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              >
                Explore Experience
              </ButtonLink>
            </motion.div>
          </div>

          {/* Right Editorial Portrait + Small Anime Character Companion */}
          <div
            ref={visualWrapperRef}
            className="relative mx-auto w-full max-w-[27rem] lg:col-span-5"
          >
            {/* Atmospheric violet/cyan studio halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 rounded-[2rem] opacity-65"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, rgba(135, 87, 255, 0.28), transparent 58%), radial-gradient(circle at 80% 78%, rgba(56, 189, 248, 0.2), transparent 56%)",
              }}
            />

            <div ref={portraitParallaxRef} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE_CINEMATIC }}
                className="overflow-hidden rounded-[1.75rem] border border-border-default bg-background-secondary p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.88)]"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[1.25rem] border border-border-subtle bg-background">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    quality={90}
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 430px"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent"
                  />
                </div>

                {/* Editorial portrait caption bar */}
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface/85 px-3.5 py-2.5">
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">
                      {profileConfig.name}
                    </p>
                    <p className="text-xs text-foreground-secondary">
                      {profileConfig.education.field}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-background-secondary px-2.5 py-1 font-mono text-[0.6875rem] text-accent-secondary">
                    <MapPin className="size-3" aria-hidden="true" />
                    <span>{profileConfig.education.location}</span>
                  </span>
                </div>
              </motion.div>

              {/* Small Anime Character Visual Companion (positioned on top-left rim so bottom caption stays clear) */}
              <div
                ref={animeBadgeRef}
                className="mt-4 sm:mt-0 sm:absolute sm:-top-5 sm:-left-5 z-20"
              >
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ duration: 0.22, ease: EASE_CINEMATIC }}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border-accent)] bg-background-secondary/95 p-2 pr-4 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9),0_0_24px_-12px_rgba(135,87,255,0.45)] backdrop-blur-md"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-[var(--border-accent)] bg-background">
                    <Image
                      src={animeHero.src}
                      alt="Anime developer persona of Shino Anson"
                      width={animeHero.width}
                      height={animeHero.height}
                      quality={90}
                      fetchPriority="low"
                      sizes="56px"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[0.625rem] tracking-[0.12em] uppercase text-accent-primary-hover">
                      Digital Persona
                    </p>
                    <p className="font-display text-xs font-semibold text-foreground">
                      Creative Technologist
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

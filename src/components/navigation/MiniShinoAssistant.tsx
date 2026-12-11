"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cpu,
  FolderKanban,
  Mail,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { RoutePath } from "@/data/types";
import { cn } from "@/lib/cn";
import { MiniShinoAvatar } from "./MiniShinoAvatar";

interface AssistantOption {
  readonly label: string;
  readonly href: RoutePath;
  readonly icon: typeof UserRound;
}

const ASSISTANT_OPTIONS: readonly AssistantOption[] = [
  { label: "Who is Shino?", href: "/about", icon: UserRound },
  { label: "Explore my projects.", href: "/projects", icon: FolderKanban },
  { label: "View my experience.", href: "/experience", icon: BriefcaseBusiness },
  { label: "Discover my skills.", href: "/skills", icon: Cpu },
  { label: "Get in touch.", href: "/contact", icon: Mail },
];

export function MiniShinoAssistant() {
  const pathname = usePathname();
  const panelId = useId();
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);

  const closePanel = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, []);

  const openPanel = useCallback(() => {
    setBubbleDismissed(true);
    setIsOpen(true);
  }, []);

  const togglePanel = useCallback(() => {
    setBubbleDismissed(true);
    setIsOpen((prev) => !prev);
  }, []);

  // Move focus cleanly to the close button when opened, and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePanel(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closePanel]);

  const showSpeechBubble = !isOpen && !bubbleDismissed;

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Assistant Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-background-secondary/95 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(135,87,255,0.2)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface/80 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="size-10 shrink-0 overflow-hidden rounded-full border border-[var(--border-accent)] bg-background">
                  <MiniShinoAvatar size={40} decorative />
                </div>
                <div>
                  <h2
                    id={titleId}
                    className="flex items-center gap-1.5 font-display text-sm font-semibold text-foreground"
                  >
                    <span>Mini Shino</span>
                    <Sparkles
                      className="size-3.5 text-accent-primary-hover"
                      aria-hidden="true"
                    />
                  </h2>
                  <p className="text-xs text-foreground-secondary">
                    Where would you like to go?
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closePanel(true)}
                aria-label="Close Mini Shino assistant"
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl border border-border-default bg-background-secondary text-foreground-secondary transition-colors duration-[var(--duration-fast)] hover:border-[var(--border-accent)] hover:text-foreground cursor-pointer"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quick Navigation Options */}
            <nav aria-label="Mini Shino quick links" className="p-2.5">
              <ul className="space-y-1">
                {ASSISTANT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isCurrent =
                    pathname === option.href ||
                    pathname.startsWith(`${option.href}/`);

                  return (
                    <li key={option.href}>
                      <Link
                        href={option.href}
                        onClick={() => closePanel(false)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={cn(
                          "group flex min-h-11 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-[background-color,border-color,color] duration-[var(--duration-fast)]",
                          isCurrent
                            ? "border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-foreground"
                            : "border-transparent text-foreground-secondary hover:border-border-default hover:bg-surface hover:text-foreground",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={cn(
                              "size-4 shrink-0 transition-colors",
                              isCurrent
                                ? "text-accent-primary-hover"
                                : "text-foreground-muted group-hover:text-accent-secondary",
                            )}
                            aria-hidden="true"
                          />
                          <span>{option.label}</span>
                        </span>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-foreground-muted transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary-hover"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech Bubble & Trigger Row */}
      <div className="pointer-events-auto flex items-end gap-2.5">
        <AnimatePresence>
          {showSpeechBubble && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.94 }}
              transition={{ duration: 0.28, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-[min(15rem,calc(100vw-6.5rem))] sm:max-w-[17rem] rounded-2xl rounded-br-sm border border-[var(--border-accent)] bg-surface/95 px-3.5 py-2.5 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.85),0_0_24px_-12px_rgba(135,87,255,0.45)] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={openPanel}
                className="block w-full pr-6 text-left text-xs leading-relaxed text-foreground cursor-pointer"
              >
                <span className="block font-semibold text-foreground">
                  Hey! I&apos;m mini Shino 👋
                </span>
                <span className="text-foreground-secondary">
                  Want to explore my digital world?
                </span>
              </button>
              <button
                type="button"
                onClick={() => setBubbleDismissed(true)}
                aria-label="Dismiss Mini Shino greeting"
                className="absolute top-1.5 right-1.5 inline-flex size-7 items-center justify-center rounded-md text-foreground-muted transition-colors hover:bg-surface-elevated hover:text-foreground cursor-pointer"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Mini Shino Chibi Trigger Button */}
        <motion.button
          ref={triggerRef}
          type="button"
          onClick={togglePanel}
          whileHover={{ scale: 1.06, y: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-label={
            isOpen
              ? "Close Mini Shino assistant"
              : "Open Mini Shino assistant"
          }
          className={cn(
            "group relative flex size-14 sm:size-16 items-center justify-center rounded-full border-2 bg-background-secondary p-0.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85),0_0_28px_-8px_rgba(135,87,255,0.55)] transition-[border-color,box-shadow] duration-[var(--duration-fast)] cursor-pointer",
            isOpen
              ? "border-accent-secondary shadow-[var(--glow-cyan)]"
              : "border-accent-primary hover:border-accent-secondary hover:shadow-[var(--glow-violet)]",
          )}
        >
          <span className="relative block size-full overflow-hidden rounded-full">
            <MiniShinoAvatar size={60} decorative />
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "absolute -top-0.5 -right-0.5 size-3.5 rounded-full border-2 border-background transition-colors",
              isOpen ? "bg-accent-secondary" : "bg-accent-primary",
            )}
          />
        </motion.button>
      </div>
    </div>
  );
}

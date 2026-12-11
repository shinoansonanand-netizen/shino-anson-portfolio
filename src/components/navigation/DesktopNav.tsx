"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNavigation } from "@/data/navigation";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

export function DesktopNav() {
  const pathname = usePathname();
  const resumePath = profileConfig.contact.resumePath;

  return (
    <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-2">
      <ul className="flex items-center gap-1 rounded-2xl border border-border-subtle/80 bg-background-secondary/60 p-1">
        {primaryNavigation.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative z-10 inline-flex min-h-9 items-center rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                  isActive
                    ? "text-foreground"
                    : "text-foreground-secondary hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-accent)] bg-surface shadow-[0_0_24px_-10px_rgba(135,87,255,0.6)]"
                  />
                )}
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-active-bar"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-accent-primary via-accent-primary-hover to-accent-secondary"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Render Download Resume strictly when a verified resume file path is configured */}
      {resumePath && (
        <a
          href={resumePath}
          download
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-2 text-sm font-medium text-foreground transition-[background-color,border-color,box-shadow] duration-[var(--duration-fast)] hover:border-accent-primary hover:bg-accent-primary-solid hover:shadow-[var(--glow-violet)]"
        >
          <Download className="size-3.5" aria-hidden="true" />
          <span>Resume</span>
        </a>
      )}
    </nav>
  );
}

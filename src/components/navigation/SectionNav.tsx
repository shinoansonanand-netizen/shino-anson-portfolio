"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export interface SectionNavItem {
  readonly id: string;
  readonly label: string;
}

export interface SectionNavProps {
  readonly items: readonly SectionNavItem[];
  readonly label?: string;
}

/**
 * Interactive sticky in-page section navigation with live ResizeObserver
 * offset syncing (`--section-nav-offset`) so anchor targets always land cleanly
 * below SiteHeader + SectionNav across desktop, tablet, and wrapped mobile rows.
 */
export function SectionNav({
  items,
  label = "On this page",
}: SectionNavProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef<number>(184);
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  // Measure live SiteHeader + SectionNav height and publish --section-nav-offset
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const root = document.documentElement;
    const header = document.querySelector("header");

    const updateStickyOffset = () => {
      const headerHeight = header?.getBoundingClientRect().height ?? 72;
      const navHeight = wrapper.getBoundingClientRect().height;
      const totalOffset = Math.ceil(headerHeight + navHeight + 24);
      offsetRef.current = totalOffset;
      root.style.setProperty("--section-nav-offset", `${totalOffset}px`);
    };

    updateStickyOffset();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateStickyOffset, { passive: true });
      return () => {
        window.removeEventListener("resize", updateStickyOffset);
        root.style.removeProperty("--section-nav-offset");
      };
    }

    const resizeObserver = new ResizeObserver(updateStickyOffset);
    resizeObserver.observe(wrapper);
    if (header) {
      resizeObserver.observe(header);
    }

    return () => {
      resizeObserver.disconnect();
      root.style.removeProperty("--section-nav-offset");
    };
  }, []);

  // Track visible section cleanly accounting for sticky header + SectionNav height
  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - offsetRef.current) -
              Math.abs(b.boundingClientRect.top - offsetRef.current),
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-180px 0px -40% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    setActiveId(id);

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();

    const headerHeight =
      document.querySelector("header")?.getBoundingClientRect().height ?? 72;
    const navHeight =
      wrapperRef.current?.getBoundingClientRect().height ?? 60;
    const offset = Math.ceil(headerHeight + navHeight + 24);
    offsetRef.current = offset;
    document.documentElement.style.setProperty(
      "--section-nav-offset",
      `${offset}px`,
    );

    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - offset,
    );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: targetTop,
      behavior: reduceMotion ? "auto" : "smooth",
    });

    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }

    if (target.hasAttribute("tabindex")) {
      target.focus({ preventScroll: true });
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="sticky top-[var(--header-height)] z-30 border-b border-border-subtle/80 bg-background/85 backdrop-blur-lg"
    >
      <Container>
        <nav
          aria-label={label}
          className="section-scrollspy-nav flex flex-wrap items-center gap-2 py-3"
        >
          <span className="hidden shrink-0 font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-foreground-muted sm:inline">
            Sections
          </span>
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px shrink-0 bg-border-default sm:inline-block"
          />
          <ul className="flex flex-wrap items-center gap-1.5">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(event) => handleNavClick(event, item.id)}
                    className={cn(
                      "section-scrollspy-link inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-[background-color,border-color,color] duration-[var(--duration-fast)]",
                      isActive
                        ? "target-current border-[var(--border-accent)] bg-surface-elevated text-foreground"
                        : "border-transparent bg-surface/60 text-foreground-secondary hover:border-border-default hover:text-foreground",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "section-scrollspy-dot size-1.5 rounded-full transition-colors",
                        isActive ? "bg-accent-primary" : "bg-border-strong",
                      )}
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </div>
  );
}

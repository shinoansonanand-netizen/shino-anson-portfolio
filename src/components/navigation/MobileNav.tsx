"use client";

import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { primaryNavigation } from "@/data/navigation";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";
import { BrandMark } from "./BrandMark";

export function MobileNav() {
  const pathname = usePathname();
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const resumePath = profileConfig.contact.resumePath;

  const openDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
  }, []);

  // Ensure the native modal dialog closes cleanly whenever the route changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, [pathname]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={openDrawer}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-label="Open menu"
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-border-default bg-surface px-3 text-sm font-medium text-foreground transition-[background-color,border-color] duration-[var(--duration-fast)] hover:border-[var(--border-accent)] hover:bg-surface-elevated cursor-pointer"
      >
        <Menu className="size-4" aria-hidden="true" />
        <span>Menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label="Site menu"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="mobile-nav-dialog"
      >
        <div className="mobile-nav-panel">
          <div className="flex min-h-[var(--header-height)] items-center justify-between border-b border-border-subtle px-5">
            <BrandMark onClick={closeDrawer} />
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-default bg-surface text-foreground transition-colors duration-[var(--duration-fast)] hover:border-[var(--border-accent)] hover:bg-surface-elevated cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 px-4 py-6">
            <ul className="flex flex-col gap-1.5">
              {primaryNavigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between rounded-xl border px-4 py-3 text-base font-medium transition-[background-color,border-color,color] duration-[var(--duration-fast)]",
                        isActive
                          ? "border-[var(--border-accent)] bg-surface-elevated text-foreground"
                          : "border-transparent text-foreground-secondary hover:border-border-subtle hover:bg-surface hover:text-foreground",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full transition-colors",
                            isActive
                              ? "bg-accent-primary"
                              : "bg-border-default",
                          )}
                        />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "size-4 transition-colors",
                          isActive
                            ? "text-accent-primary-hover"
                            : "text-foreground-muted",
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {resumePath && (
              <div className="mt-5 border-t border-border-subtle pt-5">
                <a
                  href={resumePath}
                  download
                  onClick={closeDrawer}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent-primary-solid"
                >
                  <Download className="size-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            )}
          </nav>

          <div className="border-t border-border-subtle px-5 py-5">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-foreground-muted">
              {profileConfig.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
              {profileConfig.education.field}
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}

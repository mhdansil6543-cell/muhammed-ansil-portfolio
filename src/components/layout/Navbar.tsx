"use client";

import { useCallback, useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useStickyState } from "@/hooks/useStickyState";
import { cn } from "@/lib/cn";
import { scrollToSection } from "@/lib/scroll";
import type { SectionId } from "@/types/portfolio";

/**
 * Sticky responsive navigation header featuring single-landmark semantic links,
 * active scrollspy indication, keyboard-accessible mobile modal drawer, and Contact CTA.
 */
export function Navbar() {
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const sectionIds = useMemo(
    () => NAV_ITEMS.map((item) => item.id),
    [],
  );

  const activeSection = useActiveSection(sectionIds, "home");
  const isStuck = useStickyState(12);

  const openDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }
    dialog.showModal();
    setIsDrawerOpen(true);
    closeButtonRef.current?.focus();
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsDrawerOpen(false);
  }, []);

  const handleNavClick = useCallback(
    (
      event: React.MouseEvent<HTMLAnchorElement>,
      sectionId: SectionId,
      fromDrawer = false,
    ) => {
      event.preventDefault();
      if (fromDrawer) {
        closeDrawer();
        window.requestAnimationFrame(() => {
          scrollToSection(sectionId);
        });
        return;
      }
      scrollToSection(sectionId);
    },
    [closeDrawer],
  );

  return (
    <header className={cn("site-header", isStuck && "is-stuck")}>
      <div className="site-header-bar">
        <Container size="xl">
          <div className="flex min-h-[var(--header-height)] items-center justify-between gap-4 py-2">
            <a
              href="#home"
              onClick={(event) => handleNavClick(event, "home")}
              className="group inline-flex min-h-11 min-w-0 items-center gap-3 rounded-xl px-1.5 text-foreground transition-colors hover:text-secondary"
            >
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 font-mono text-xs font-bold tracking-wider text-foreground transition-colors group-hover:border-secondary/60"
              >
                {PERSONAL_INFO.monogram}
              </span>
              <span className="flex min-w-0 flex-col leading-none">
                <span className="truncate font-display text-sm font-bold tracking-tight sm:text-base">
                  {PERSONAL_INFO.fullName}
                </span>
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
                  Portfolio
                </span>
              </span>
            </a>

            <nav aria-label="Primary" className="flex shrink-0 items-center gap-2 lg:gap-3 xl:gap-4">
              <ul className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(event) => handleNavClick(event, item.id)}
                        data-active={isActive ? "true" : undefined}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "nav-link relative inline-flex min-h-11 items-center gap-2 rounded-xl border border-transparent px-2.5 xl:px-3.5 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "text-foreground"
                            : "text-muted hover:bg-surface-elevated/75 hover:text-foreground",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full transition-opacity",
                            isActive ? "bg-secondary opacity-100" : "bg-transparent opacity-0",
                          )}
                        />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="hidden lg:block">
                <Button
                  href="#contact"
                  variant="primary"
                  size="sm"
                  onClick={(event) => handleNavClick(event, "contact")}
                  rightIcon={<ArrowUpRight className="size-4" />}
                >
                  Contact
                </Button>
              </div>

              <button
                type="button"
                onClick={openDrawer}
                aria-expanded={isDrawerOpen}
                aria-controls={drawerId}
                aria-label="Open navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-surface px-3 text-sm font-medium text-foreground transition-colors hover:border-[#8B5CF6]/60 hover:bg-surface-elevated lg:hidden"
              >
                <Menu aria-hidden="true" className="size-5" />
                <span className="hidden sm:inline">Menu</span>
              </button>

              <dialog
                ref={dialogRef}
                id={drawerId}
                aria-label="Mobile navigation"
                onClose={() => setIsDrawerOpen(false)}
                onClick={(event) => {
                  if (event.target === dialogRef.current) {
                    closeDrawer();
                  }
                }}
                className="mobile-drawer"
              >
                <div className="flex min-h-full flex-col justify-between gap-6 p-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex size-9 items-center justify-center rounded-lg border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 font-mono text-xs font-bold text-foreground"
                        >
                          {PERSONAL_INFO.monogram}
                        </span>
                        <div className="flex flex-col">
                          <span className="font-display text-sm font-bold text-foreground">
                            {PERSONAL_INFO.fullName}
                          </span>
                          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
                            Navigation
                          </span>
                        </div>
                      </div>

                      <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={closeDrawer}
                        aria-label="Close navigation menu"
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border-strong bg-surface-elevated text-foreground transition-colors hover:border-secondary/60"
                      >
                        <X aria-hidden="true" className="size-5" />
                      </button>
                    </div>

                    <ul className="mt-6 flex flex-col gap-2">
                      {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <li key={item.id}>
                            <a
                              href={item.href}
                              onClick={(event) => handleNavClick(event, item.id, true)}
                              data-active={isActive ? "true" : undefined}
                              aria-current={isActive ? "location" : undefined}
                              className={cn(
                                "nav-link flex min-h-11 items-center justify-between rounded-xl border border-transparent px-4 py-3 text-base font-medium transition-colors",
                                isActive
                                  ? "text-foreground"
                                  : "text-muted hover:bg-surface-elevated hover:text-foreground",
                              )}
                            >
                              <span>{item.label}</span>
                              {isActive ? (
                                <span
                                  aria-hidden="true"
                                  className="size-2 rounded-full bg-secondary"
                                />
                              ) : null}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-5">
                    <Button
                      href="#contact"
                      variant="primary"
                      size="md"
                      className="w-full"
                      onClick={(event) => handleNavClick(event, "contact", true)}
                      rightIcon={<ArrowUpRight className="size-4" />}
                    >
                      Get in Touch
                    </Button>
                  </div>
                </div>
              </dialog>
            </nav>
          </div>
        </Container>
      </div>
    </header>
  );
}

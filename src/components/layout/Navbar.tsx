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
 * Slim minimalist header featuring ANSIL / MUHAMMED ANSIL M left branding,
 * optional verified center profile link, uppercase right section links,
 * active scrollspy indicator, and keyboard-accessible mobile modal drawer.
 */
export function Navbar() {
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const sectionIds = useMemo<SectionId[]>(
    () => ["home", ...NAV_ITEMS.map((item) => item.id)],
    [],
  );

  const activeSection = useActiveSection(sectionIds, "home");
  const isStuck = useStickyState(12);

  const verifiedCenterLink = useMemo(() => {
    const linkedin = PERSONAL_INFO.socials.find(
      (s) => s.platform === "linkedin" && s.status === "verified" && s.href,
    );
    if (linkedin) {
      return linkedin;
    }
    return PERSONAL_INFO.socials.find(
      (s) => s.status === "verified" && Boolean(s.href),
    );
  }, []);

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
      <div className="site-header-bar border-b border-border/50">
        <Container size="xl" className="max-w-[90rem]">
          <div className="flex min-h-[var(--header-height)] items-center justify-between gap-4">
            {/* Left branding: initials badge + ANSIL / MUHAMMED ANSIL M */}
            <a
              href="#home"
              onClick={(event) => handleNavClick(event, "home")}
              className="group inline-flex min-h-11 min-w-0 items-center gap-2.5 text-foreground transition-colors hover:text-secondary"
            >
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-md border border-[#8B5CF6]/55 bg-[#8B5CF6]/15 font-mono text-[0.6875rem] font-bold tracking-wider text-foreground transition-colors group-hover:border-secondary/70"
              >
                {PERSONAL_INFO.monogram}
              </span>
              <span className="flex min-w-0 items-baseline gap-2 leading-none">
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-foreground">
                  {PERSONAL_INFO.brandName}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-border-strong sm:inline"
                >
                  /
                </span>
                <span className="hidden truncate font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted sm:inline">
                  {PERSONAL_INFO.fullName}
                </span>
              </span>
            </a>

            {/* Center slot: verified LinkedIn/profile URL if confirmed; otherwise understated label */}
            <div className="hidden justify-center xl:flex">
              {verifiedCenterLink?.href ? (
                <a
                  href={verifiedCenterLink.href}
                  target={
                    verifiedCenterLink.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    verifiedCenterLink.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex min-h-10 items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-secondary"
                >
                  <span>
                    {verifiedCenterLink.handle ??
                      verifiedCenterLink.href.replace(/^https?:\/\//, "")}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              ) : (
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted/75">
                  {PERSONAL_INFO.phaseLabel}
                </span>
              )}
            </div>

            {/* Right slim uppercase navigation */}
            <nav aria-label="Primary" className="flex shrink-0 items-center gap-3">
              <ul className="hidden items-center gap-5 xl:gap-7 md:flex">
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
                          "nav-link relative inline-flex min-h-10 items-center gap-1.5 px-1 py-1.5 font-mono text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors",
                          isActive
                            ? "text-foreground"
                            : "text-muted hover:text-foreground",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full transition-opacity",
                            isActive
                              ? "bg-secondary opacity-100"
                              : "bg-transparent opacity-0",
                          )}
                        />
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-1 bottom-0.5 h-[2px] rounded-full transition-opacity",
                            isActive
                              ? "bg-secondary opacity-100"
                              : "opacity-0",
                          )}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={openDrawer}
                aria-expanded={isDrawerOpen}
                aria-controls={drawerId}
                aria-label="Open navigation menu"
                className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-border-strong/70 bg-surface/70 px-2.5 text-xs font-mono uppercase tracking-[0.12em] text-foreground transition-colors hover:border-secondary/60 md:hidden"
              >
                <Menu aria-hidden="true" className="size-4" />
                <span>Menu</span>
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

"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Container as ContainerIcon,
  ExternalLink,
  Globe,
  Layers,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  AnimatedSection,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PROJECTS_DATA } from "@/data";
import { cn } from "@/lib/cn";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Data & AI",
  "CMS & Web",
];

function ProjectArchitecturePreview({ project }: { project: ProjectItem }) {
  switch (project.architectureStyle) {
    case "microservices":
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[0.6875rem]">
            <span className="rounded-lg border border-secondary/45 bg-secondary/10 px-2.5 py-1 text-secondary">
              React.js UI
            </span>
            <span aria-hidden="true" className="text-muted">
              →
            </span>
            <span className="rounded-lg border border-[#8B5CF6]/55 bg-[#8B5CF6]/15 px-2.5 py-1 text-[#C4B5FD]">
              Django / DRF
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[0.625rem] text-muted">
            <span className="rounded-md border border-border-strong bg-background/70 px-2 py-0.5">
              PostgreSQL
            </span>
            <span className="rounded-md border border-border-strong bg-background/70 px-2 py-0.5">
              Redis + Celery
            </span>
            <span className="rounded-md border border-secondary/35 bg-background/70 px-2 py-0.5 text-secondary">
              Docker
            </span>
          </div>
        </div>
      );
    case "fullstack":
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-secondary">
            <Layers aria-hidden="true" className="size-5" />
          </div>
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] text-muted">
            <span className="text-foreground">React Client</span>
            <span aria-hidden="true">↔</span>
            <span className="text-secondary">REST APIs</span>
            <span aria-hidden="true">↔</span>
            <span className="text-[#C4B5FD]">Django ORM</span>
          </div>
        </div>
      );
    case "commerce":
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl border border-secondary/45 bg-secondary/12 text-secondary">
            <ShoppingBag aria-hidden="true" className="size-5" />
          </div>
          <div className="flex flex-wrap justify-center gap-2 font-mono text-[0.625rem] text-muted">
            <span className="rounded-md border border-border-strong bg-background/70 px-2 py-0.5">
              Product Catalog
            </span>
            <span className="rounded-md border border-border-strong bg-background/70 px-2 py-0.5">
              Order & Inventory SQL
            </span>
          </div>
        </div>
      );
    case "analytics":
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl border border-[#22D3EE]/45 bg-[#22D3EE]/12 text-secondary">
            <BarChart3 aria-hidden="true" className="size-5" />
          </div>
          <div className="flex items-end gap-1.5" aria-hidden="true">
            <span className="h-4 w-2 rounded-sm bg-[#8B5CF6]/55" />
            <span className="h-7 w-2 rounded-sm bg-[#8B5CF6]/75" />
            <span className="h-5 w-2 rounded-sm bg-[#22D3EE]/70" />
            <span className="h-9 w-2 rounded-sm bg-[#22D3EE]" />
            <span className="h-6 w-2 rounded-sm bg-[#5EEAD4]/85" />
          </div>
          <span className="font-mono text-[0.625rem] uppercase tracking-wider text-muted">
            Pandas · NumPy Dataset Pipeline
          </span>
        </div>
      );
    case "cms":
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 text-[#C4B5FD]">
            <Globe aria-hidden="true" className="size-5" />
          </div>
          <div className="flex flex-wrap justify-center gap-2 font-mono text-[0.625rem] text-muted">
            <span className="rounded-md border border-border-strong bg-background/70 px-2 py-0.5">
              CIPL Services
            </span>
            <span className="rounded-md border border-border-strong bg-background/70 px-2 py-0.5">
              WordPress · Drupal
            </span>
          </div>
        </div>
      );
  }
}

function isOutsideRect(
  clientX: number,
  clientY: number,
  rect: DOMRect,
): boolean {
  return (
    clientX < rect.left ||
    clientX > rect.right ||
    clientY < rect.top ||
    clientY > rect.bottom
  );
}

/**
 * Animated Software Engineering Projects showcase with category filtering,
 * clip-path architectural previews, desktop perspective tilt, and interactive case-study dialog.
 */
export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const dialogTitleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const visibleProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  const openProjectModal = useCallback((project: ProjectItem) => {
    setActiveProject(project);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeProjectModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setActiveProject(null);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      pressedOutsideRef.current = isOutsideRect(
        event.clientX,
        event.clientY,
        dialog.getBoundingClientRect(),
      );
    };
    const onPointerUp = (event: PointerEvent) => {
      if (
        pressedOutsideRef.current &&
        isOutsideRect(
          event.clientX,
          event.clientY,
          dialog.getBoundingClientRect(),
        )
      ) {
        closeProjectModal();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [closeProjectModal]);

  return (
    <SectionWrapper
      id="projects"
      labelledby="projects-heading"
      atmosphere="violet-left"
    >
      <AnimatedSection className="relative z-10">
        <Container size="xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="projects-heading"
              eyebrow="04 // Key Projects"
              title="Software Engineering"
              highlight="Work"
              description="Selected full-stack platforms, distributed services, analytics dashboards, and enterprise CMS revamps."
            />

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-200",
                      active
                        ? "border-secondary bg-secondary/15 text-foreground shadow-[0_0_20px_rgb(34_211_238_/_0.18)]"
                        : "border-border-strong bg-surface/80 text-muted hover:border-[#8B5CF6]/55 hover:text-foreground",
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <StaggerContainer
            key={selectedCategory}
            staggerDelay={0.1}
            delayChildren={0.05}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project, index) => (
              <StaggerItem
                key={project.id}
                variant="fadeUp"
                className="h-full"
              >
                <TiltCard maxTiltDeg={3.5}>
                  <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/90 transition-all duration-300 active:scale-[0.99] [@media(hover:hover)]:hover:border-[#8B5CF6]/60 [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgb(139_92_246_/_0.14)]">
                    <div>
                      <Reveal variant="clipMediaReveal">
                        <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-border bg-surface-elevated/80 p-5">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45 transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                          />
                          <div className="relative z-10 flex w-full flex-col items-center justify-center transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.03]">
                            <ProjectArchitecturePreview project={project} />
                          </div>
                          <span className="absolute top-3 left-3 z-10 rounded-md border border-border-strong/70 bg-background/80 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-muted">
                            {String(index + 1).padStart(2, "0")} ·{" "}
                            {project.category}
                          </span>
                        </div>
                      </Reveal>

                      <Reveal variant="fadeUp" delay={0.1}>
                        <div className="flex flex-col gap-3 p-6">
                          <h3 className="text-heading-3 font-semibold text-foreground">
                            {project.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-muted">
                            {project.summary}
                          </p>
                        </div>
                      </Reveal>
                    </div>

                    <div className="flex flex-col gap-4 px-6 pb-6">
                      <StaggerContainer
                        as="ul"
                        staggerDelay={0.04}
                        delayChildren={0.12}
                        className="flex flex-wrap gap-2"
                      >
                        {project.tags.map((tag) => (
                          <StaggerItem as="li" variant="scaleReveal" key={tag}>
                            <Badge variant="default" mono>
                              {tag}
                            </Badge>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border-strong bg-surface-elevated/80 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-secondary/60 hover:text-secondary"
                        >
                          <ContainerIcon
                            aria-hidden="true"
                            className="size-3.5 text-secondary"
                          />
                          <span>Architecture Details</span>
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        </button>

                        <div className="flex flex-wrap items-center gap-2">
                          {project.liveUrl ? (
                            <Button
                              href={project.liveUrl}
                              variant="primary"
                              size="sm"
                              rightIcon={<ExternalLink className="size-3.5" />}
                            >
                              Live Demo
                            </Button>
                          ) : null}
                          {project.repositoryUrl ? (
                            <Button
                              href={project.repositoryUrl}
                              variant="outline"
                              size="sm"
                              rightIcon={<ExternalLink className="size-3.5" />}
                            >
                              Source
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </AnimatedSection>

      {/* Native accessible case-study dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setActiveProject(null)}
        className="portfolio-modal"
      >
        {activeProject ? (
          <div className="flex max-h-[calc(100dvh-3rem)] flex-col overflow-hidden">
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                  {activeProject.category}
                </p>
                <h1
                  id={dialogTitleId}
                  className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl"
                >
                  {activeProject.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={closeProjectModal}
                aria-label="Close project details dialog"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border-strong bg-background text-foreground transition-colors hover:border-secondary/60"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-muted">
              <p className="text-foreground/90">{activeProject.summary}</p>

              <div className="mt-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                  Key Engineering Contributions
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-border/80 pt-4">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                  Technology Stack
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <Badge key={tag} variant="primary" mono>
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </SectionWrapper>
  );
}

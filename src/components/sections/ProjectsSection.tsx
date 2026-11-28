import { ExternalLink, FolderKanban } from "lucide-react";
import {
  AnimatedSection,
  ParallaxElement,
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

/**
 * Animated Projects section featuring clip-path media reveals, sequential badges,
 * subtle background parallax glow, desktop 3D tilt, and touch-friendly mobile taps.
 */
export function ProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
      labelledby="projects-heading"
      className="overflow-hidden"
    >
      {/* Subtle decorative parallax depth accent */}
      <ParallaxElement
        offsetY={22}
        className="pointer-events-none absolute -top-16 right-8 z-0 hidden size-72 rounded-full opacity-40 lg:block"
      >
        <div className="size-72 rounded-full bg-[#8B5CF6]/12 blur-3xl" />
      </ParallaxElement>

      <AnimatedSection className="relative z-10">
        <Container size="xl">
          <SectionHeading
            id="projects-heading"
            eyebrow="04 // Showcase"
            title="Featured"
            highlight="Projects"
            description="Modular card layout reserved for verified engineering builds, interactive 3D work, and confirmed links."
          />

          <StaggerContainer
            staggerDelay={0.11}
            delayChildren={0.08}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {PROJECTS_DATA.map((project, index) => (
              <StaggerItem key={project.id} variant="fadeUp" className="h-full">
                <TiltCard maxTiltDeg={3.5}>
                  <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface/90 transition-all duration-300 active:scale-[0.99] [@media(hover:hover)]:hover:border-[#8B5CF6]/60 [@media(hover:hover)]:hover:shadow-[0_16px_40px_rgb(139_92_246_/_0.14)]">
                    <div>
                      <Reveal variant="clipMediaReveal">
                        <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-border bg-surface-elevated/80 p-6">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45 transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-105"
                          />
                          <div className="relative z-10 flex flex-col items-center gap-2 text-center transition-transform duration-500 [@media(hover:hover)]:group-hover:scale-[1.04]">
                            <div className="flex size-12 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 text-secondary">
                              <FolderKanban
                                aria-hidden="true"
                                className="size-6"
                              />
                            </div>
                            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                              Slot {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                      </Reveal>

                      <Reveal variant="fadeUp" delay={0.1}>
                        <div className="flex flex-col gap-3 p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-heading-3 font-semibold text-foreground">
                              {project.title}
                            </h3>
                            {project.status === "placeholder" ? (
                              <Badge variant="outline" mono>
                                Phase 1 Slot
                              </Badge>
                            ) : null}
                          </div>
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
                        delayChildren={0.14}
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

                      <div className="flex flex-wrap items-center gap-3 border-t border-border/80 pt-4">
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
                        {!project.liveUrl && !project.repositoryUrl ? (
                          <span className="font-mono text-xs text-muted">
                            Confirmed URLs pending Phase 2 content
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}

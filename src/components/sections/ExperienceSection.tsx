"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Briefcase, Clock } from "lucide-react";
import {
  AnimatedSection,
  CINEMATIC_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_TRIGGER,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EXPERIENCE_DATA } from "@/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

/**
 * Scroll-synchronized Experience timeline drawing the vertical rail as visitor scrolls,
 * scaling timeline nodes, and alternating card horizontal reveals sequentially.
 */
export function ExperienceSection() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScrollProgress({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });

  return (
    <SectionWrapper id="experience" labelledby="experience-heading" surface="subtle">
      <AnimatedSection>
        <Container size="xl">
          <SectionHeading
            id="experience-heading"
            eyebrow="03 // Timeline"
            title="Work"
            highlight="Experience"
            description="Chronological timeline layout prepared for verified roles, organizations, employment dates, and outcomes."
          />

          <div className="relative mt-10">
            {/* Static subtle rail track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-border"
            />
            {/* Progressive scroll-linked glowing timeline fill */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: reducedMotion ? 1 : scrollYProgress,
              }}
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] -translate-x-[0.5px] origin-top bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE] to-[#5EEAD4]"
            />

            <ol
              ref={timelineRef}
              className="flex flex-col gap-6 ps-6 sm:ps-8"
            >
              {EXPERIENCE_DATA.map((entry, index) => (
                <li key={entry.id} className="relative">
                  <motion.span
                    aria-hidden="true"
                    initial={reducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.45, opacity: 0.35 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={VIEWPORT_TRIGGER}
                    transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                    className="absolute -start-[2.05rem] sm:-start-[2.55rem] top-7 z-10 flex size-4 items-center justify-center rounded-full border-2 border-secondary bg-background shadow-[0_0_12px_rgb(34_211_238_/_0.45)]"
                  />

                  <StaggerContainer
                    staggerDelay={0.07}
                    delayChildren={0.05}
                    className="rounded-2xl border border-border bg-surface/90 p-6 transition-all duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_12px_32px_rgb(139_92_246_/_0.1)]"
                  >
                    <StaggerItem
                      variant={index % 2 === 0 ? "slideLeft" : "slideRight"}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <Briefcase
                              aria-hidden="true"
                              className="size-4 text-secondary"
                            />
                            <h3 className="text-heading-3 font-semibold text-foreground">
                              {entry.role}
                            </h3>
                            {entry.status === "placeholder" ? (
                              <Badge variant="outline" mono>
                                Pending Verified Data
                              </Badge>
                            ) : null}
                          </div>
                          <p className="text-sm font-medium text-muted">
                            {entry.organization}
                            {entry.location ? ` · ${entry.location}` : ""}
                          </p>
                        </div>

                        <Reveal variant="blurReveal" delay={0.14}>
                          <Badge variant="primary" mono className="self-start">
                            <Clock aria-hidden="true" className="size-3.5" />
                            {entry.period}
                          </Badge>
                        </Reveal>
                      </div>
                    </StaggerItem>

                    <StaggerItem variant="fadeUp">
                      <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
                        {entry.summary}
                      </p>
                    </StaggerItem>

                    {entry.highlights.length > 0 ? (
                      <StaggerContainer
                        as="ul"
                        staggerDelay={0.06}
                        delayChildren={0.1}
                        className="mt-4 flex flex-col gap-2 border-t border-border/80 pt-4 text-sm text-muted"
                      >
                        {entry.highlights.map((point) => (
                          <StaggerItem
                            as="li"
                            variant="fadeUp"
                            key={point}
                            className="flex items-start gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary"
                            />
                            <span>{point}</span>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    ) : null}
                  </StaggerContainer>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}

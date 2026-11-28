"use client";

import { useMemo, useState } from "react";
import {
  Container as ContainerIcon,
  Cpu,
  Database,
  Layout,
  Server,
} from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SKILLS_DATA } from "@/data";
import { cn } from "@/lib/cn";

const DOMAIN_ICONS: Record<string, typeof Server> = {
  "backend-apis": Server,
  "frontend-ui": Layout,
  databases: Database,
  "devops-cms": ContainerIcon,
  "data-cv": Cpu,
};

/**
 * Interactive Skills section displaying Muhammed Ansil M's verified technology domains
 * with animated category filter controls, left-to-right staggered reveals, and desktop tilt.
 */
export function SkillsSection() {
  const [selectedDomainId, setSelectedDomainId] = useState<string>("all");

  const totalTechCount = useMemo(
    () => SKILLS_DATA.reduce((sum, group) => sum + group.items.length, 0),
    [],
  );

  const visibleGroups = useMemo(
    () =>
      selectedDomainId === "all"
        ? SKILLS_DATA
        : SKILLS_DATA.filter((group) => group.id === selectedDomainId),
    [selectedDomainId],
  );

  return (
    <SectionWrapper
      id="skills"
      labelledby="skills-heading"
      atmosphere="cyan-left"
    >
      <AnimatedSection>
        <Container size="xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="skills-heading"
              eyebrow="02 // Capabilities"
              title="Technical"
              highlight="Skills"
              description="Production stack spanning Python/Django APIs, React.js interfaces, relational databases, Dockerized workflows, and computer vision."
            />

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              <Badge variant="secondary" mono>
                {SKILLS_DATA.length} Domains
              </Badge>
              <Badge variant="outline" mono>
                {totalTechCount} Technologies
              </Badge>
            </div>
          </div>

          {/* Interactive Domain Filter Controls */}
          <div
            role="group"
            aria-label="Filter skills by engineering domain"
            className="mt-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedDomainId("all")}
              aria-pressed={selectedDomainId === "all"}
              className={cn(
                "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-200",
                selectedDomainId === "all"
                  ? "border-secondary bg-secondary/15 text-foreground shadow-[0_0_20px_rgb(34_211_238_/_0.18)]"
                  : "border-border-strong bg-surface/80 text-muted hover:border-[#8B5CF6]/55 hover:text-foreground",
              )}
            >
              All Domains
            </button>
            {SKILLS_DATA.map((group) => {
              const active = selectedDomainId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedDomainId(group.id)}
                  aria-pressed={active}
                  className={cn(
                    "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-200",
                    active
                      ? "border-secondary bg-secondary/15 text-foreground shadow-[0_0_20px_rgb(34_211_238_/_0.18)]"
                      : "border-border-strong bg-surface/80 text-muted hover:border-[#8B5CF6]/55 hover:text-foreground",
                  )}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          <StaggerContainer
            key={selectedDomainId}
            staggerDelay={0.1}
            delayChildren={0.04}
            className={cn(
              "mt-8 grid grid-cols-1 gap-6",
              visibleGroups.length === 1
                ? "md:grid-cols-1 lg:max-w-2xl"
                : "md:grid-cols-2 lg:grid-cols-3",
            )}
          >
            {visibleGroups.map((group) => {
              const Icon = DOMAIN_ICONS[group.id] ?? Server;
              const isSecondary = group.accent === "secondary";
              return (
                <StaggerItem
                  key={group.id}
                  variant="slideLeft"
                  className="h-full"
                >
                  <TiltCard maxTiltDeg={3}>
                    <article
                      className={cn(
                        "group flex h-full flex-col justify-between gap-5 rounded-2xl border border-border bg-surface/90 p-6 transition-all duration-300",
                        isSecondary
                          ? "hover:border-[#22D3EE]/55 hover:shadow-[0_14px_36px_rgb(34_211_238_/_0.1)]"
                          : "hover:border-[#8B5CF6]/55 hover:shadow-[0_14px_36px_rgb(139_92_246_/_0.12)]",
                      )}
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div
                            className={cn(
                              "flex size-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105",
                              isSecondary
                                ? "border-[#22D3EE]/35 bg-[#22D3EE]/10 text-secondary"
                                : "border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-[#C4B5FD]",
                            )}
                          >
                            <Icon aria-hidden="true" className="size-5" />
                          </div>
                          <Badge variant="outline" mono>
                            {group.items.length} Tools
                          </Badge>
                        </div>

                        <h3 className="text-heading-3 font-semibold text-foreground">
                          {group.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted">
                          {group.description}
                        </p>
                      </div>

                      <StaggerContainer
                        as="ul"
                        staggerDelay={0.04}
                        delayChildren={0.1}
                        className="flex flex-wrap gap-2 border-t border-border/80 pt-4"
                      >
                        {group.items.map((item) => (
                          <StaggerItem
                            as="li"
                            variant="scaleReveal"
                            key={item.name}
                          >
                            <Badge
                              variant={isSecondary ? "secondary" : "primary"}
                              className="transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/65"
                            >
                              {item.name}
                            </Badge>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    </article>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}

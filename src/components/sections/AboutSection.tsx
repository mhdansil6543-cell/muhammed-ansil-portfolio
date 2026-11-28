import { Database, Layers, Sparkles } from "lucide-react";
import {
  AnimatedSection,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TiltCard,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PERSONAL_INFO } from "@/data";

const ENGINEERING_PILLARS = [
  {
    id: "pillar-fullstack",
    title: "Full-Stack Engineering",
    description:
      "Designing and revamping modular React.js interfaces alongside Python, Django, Django REST Framework APIs, and PHP/Laravel web applications.",
    icon: Layers,
  },
  {
    id: "pillar-cloud-db",
    title: "Databases & Docker Workflows",
    description:
      "Architecting relational data models across PostgreSQL, MySQL, and SQLite with Dockerized environments, Redis caching, and Celery queues.",
    icon: Database,
  },
  {
    id: "pillar-ui-ai",
    title: "UI/UX & Computer Vision",
    description:
      "Crafting accessible cross-device interfaces with Tailwind CSS and Figma while applying Python, OpenCV, MediaPipe, and AI-assisted workflows.",
    icon: Sparkles,
  },
] as const;

/**
 * Animated About section presenting Muhammed Ansil M's verified profile metadata,
 * engineering summary, and core technical pillars.
 */
export function AboutSection() {
  return (
    <SectionWrapper
      id="about"
      labelledby="about-heading"
      surface="surface"
      atmosphere="violet-right"
    >
      <AnimatedSection>
        <Container size="xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                id="about-heading"
                eyebrow="01 // About"
                title="Engineering"
                highlight="Profile"
                description={PERSONAL_INFO.aboutSummary}
              />

              <Reveal variant="scaleReveal" delay={0.12} className="mt-6">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-[#8B5CF6]/45 sm:p-6 before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#22D3EE]/45 before:to-transparent">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                      Developer Metadata
                    </span>
                    <Badge variant="primary" mono>
                      1 Year Experience
                    </Badge>
                  </div>
                  <dl className="mt-4 text-sm">
                    <StaggerContainer
                      staggerDelay={0.07}
                      delayChildren={0.12}
                      className="grid grid-cols-1 gap-3"
                    >
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Engineer</dt>
                        <dd className="font-medium text-foreground">
                          {PERSONAL_INFO.fullName}
                        </dd>
                      </StaggerItem>
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Location</dt>
                        <dd className="text-foreground">
                          {PERSONAL_INFO.location}
                        </dd>
                      </StaggerItem>
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Degree Track</dt>
                        <dd className="text-foreground">
                          BCA (2024 – 2028)
                        </dd>
                      </StaggerItem>
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Email</dt>
                        <dd className="font-mono text-xs text-secondary">
                          {PERSONAL_INFO.email}
                        </dd>
                      </StaggerItem>
                      <StaggerItem
                        variant="fadeUp"
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <dt className="text-muted">Languages</dt>
                        <dd className="text-right text-xs text-muted">
                          {PERSONAL_INFO.languages
                            .map((l) => l.language)
                            .join(" · ")}
                        </dd>
                      </StaggerItem>
                    </StaggerContainer>
                  </dl>
                </div>
              </Reveal>
            </div>

            <StaggerContainer
              staggerDelay={0.11}
              delayChildren={0.1}
              className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-3"
            >
              {ENGINEERING_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem key={pillar.id} variant="fadeUp" className="h-full">
                    <TiltCard maxTiltDeg={3}>
                      <article className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface/90 p-5 transition-all duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_14px_36px_rgb(139_92_246_/_0.12)] sm:p-6">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-secondary transition-transform duration-300 group-hover:scale-105">
                          <Icon aria-hidden="true" className="size-5" />
                        </div>
                        <h3 className="text-heading-3 font-semibold text-foreground">
                          {pillar.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted">
                          {pillar.description}
                        </p>
                      </article>
                    </TiltCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}

import { Box, Layers, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PERSONAL_INFO } from "@/data";

const ARCHITECTURE_PILLARS = [
  {
    id: "pillar-foundation",
    title: "Modular App Architecture",
    description:
      "Clean separation between App Router pages, reusable UI primitives, section layouts, hooks, and centralized TypeScript data.",
    icon: Layers,
  },
  {
    id: "pillar-spatial",
    title: "3D Stage Ready",
    description:
      "Dedicated Three.js / React Three Fiber component boundary prepared for interactive Phase 2 WebGL experiences.",
    icon: Box,
  },
  {
    id: "pillar-a11y",
    title: "Accessible by Default",
    description:
      "Semantic landmarks, keyboard focus management, WCAG-conscious contrast, and reduced-motion support baked into the system.",
    icon: ShieldCheck,
  },
] as const;

/**
 * Phase 1 About section providing verified identity metadata slots
 * and system architecture pillars without fabricating personal biography claims.
 */
export function AboutSection() {
  return (
    <SectionWrapper id="about" labelledby="about-heading" surface="surface">
      <Container size="xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              id="about-heading"
              eyebrow="01 // About"
              title="Profile &"
              highlight="Foundation"
              description={PERSONAL_INFO.aboutSummary}
            />

            <div className="mt-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Profile Metadata
                </span>
                <Badge variant="primary" mono>
                  Phase 1 Slot
                </Badge>
              </div>
              <dl className="mt-4 grid grid-cols-1 gap-3 text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted">Owner</dt>
                  <dd className="font-medium text-foreground">{PERSONAL_INFO.fullName}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted">Location</dt>
                  <dd className="font-mono text-xs text-muted">
                    {PERSONAL_INFO.location ?? "Pending verification"}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-muted">Availability</dt>
                  <dd className="font-mono text-xs text-muted">
                    {PERSONAL_INFO.availability ?? "Pending verification"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-7 lg:grid-cols-1 xl:grid-cols-3">
            {ARCHITECTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="flex flex-col gap-3 rounded-2xl border border-border bg-surface/90 p-5 sm:p-6 transition-colors hover:border-[#8B5CF6]/45"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 text-secondary">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <h3 className="text-heading-3 font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

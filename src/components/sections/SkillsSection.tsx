import { CodeXml } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SKILLS_DATA } from "@/data";

/**
 * Phase 1 Skills section displaying categorized capability slots from centralized TypeScript data.
 */
export function SkillsSection() {
  return (
    <SectionWrapper id="skills" labelledby="skills-heading">
      <Container size="xl">
        <SectionHeading
          id="skills-heading"
          eyebrow="02 // Capabilities"
          title="Technical"
          highlight="Skills"
          description="Categorized grid prepared for Muhammed Ansil M's verified technology stack, frameworks, and tools."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS_DATA.map((group) => (
            <article
              key={group.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface/90 p-6 transition-colors hover:border-[#22D3EE]/45"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-secondary">
                    <CodeXml aria-hidden="true" className="size-5" />
                  </div>
                  {group.status === "placeholder" ? (
                    <Badge variant="outline" mono>
                      Phase 1 Slot
                    </Badge>
                  ) : null}
                </div>

                <h3 className="text-heading-3 font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 border-t border-border/80 pt-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <Badge
                      variant={group.status === "placeholder" ? "default" : "primary"}
                      mono={group.status === "placeholder"}
                    >
                      {item.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}

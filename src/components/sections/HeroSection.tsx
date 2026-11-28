import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroSceneCanvas } from "@/components/three/HeroSceneCanvas";
import { HeroPointerProvider } from "@/components/three/character/HeroPointerContext";
import { PERSONAL_INFO } from "@/data";

/**
 * Hero section layout establishing primary page heading (`<h1>`),
 * verified identity, navigation actions, and interactive 3D developer avatar stage.
 */
export function HeroSection() {
  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <Container size="xl">
        <HeroPointerProvider>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-7">
            <Badge variant="secondary" mono>
              <Sparkles aria-hidden="true" className="size-3.5" />
              {PERSONAL_INFO.phaseLabel}
            </Badge>

            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-sm">
                {PERSONAL_INFO.portfolioTitle}
              </p>
              <h1
                id="hero-heading"
                className="text-display font-bold tracking-tight text-foreground"
              >
                {PERSONAL_INFO.fullName.split(" ").slice(0, -1).join(" ")}{" "}
                <GradientText variant="accent">
                  {PERSONAL_INFO.fullName.split(" ").slice(-1)[0]}
                </GradientText>
              </h1>
              <p className="max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
                {PERSONAL_INFO.heroSummary}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="size-4" />}
              >
                Explore Projects
              </Button>
              <Button
                href="#contact"
                variant="outline"
                size="lg"
                rightIcon={<ArrowDown className="size-4" />}
              >
                Contact Section
              </Button>
            </div>

            <div className="pt-2">
              <p className="mb-2.5 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-muted">
                Profile Channels
              </p>
              <SocialLinks links={PERSONAL_INFO.socials} />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <HeroSceneCanvas />
          </div>
          </div>
        </HeroPointerProvider>
      </Container>
    </section>
  );
}

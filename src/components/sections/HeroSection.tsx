import { FileDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroSceneCanvas } from "@/components/three/HeroSceneCanvas";
import { HeroPointerProvider } from "@/components/three/character/HeroPointerContext";
import { PERSONAL_INFO } from "@/data";
import {
  HeroLineMask,
  HeroReveal,
  HeroScrollChoreography,
  HeroStageEntrance,
} from "./HeroReveal";

/**
 * Full-width cinematic Hero composition with coordinated entrance choreography,
 * line-by-line name & title reveal, automatic 3D interactive avatar, and scroll transition into About.
 */
export function HeroSection() {
  const [firstNameLine, ...restNameParts] = PERSONAL_INFO.fullName.split(" ");
  const secondNameLine = restNameParts.join(" ");

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-var(--header-height))] w-full flex-col overflow-hidden bg-background"
    >
      <HeroPointerProvider className="relative flex flex-1 flex-col">
        <HeroScrollChoreography
          className="relative flex flex-1 flex-col"
          glowLayer={
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 46% 52% at 50% 48%, rgb(34 211 238 / 0.13), transparent 72%), radial-gradient(ellipse 34% 38% at 74% 26%, rgb(139 92 246 / 0.15), transparent 70%), radial-gradient(ellipse 90% 70% at 50% 100%, rgb(8 9 13 / 0.96), transparent 65%)",
              }}
            />
          }
          stageLayer={
            <HeroStageEntrance className="order-2 relative h-[20.5rem] w-full overflow-hidden sm:h-[23.5rem] md:order-none md:absolute md:inset-0 md:z-0 md:h-full">
              <HeroSceneCanvas />
            </HeroStageEntrance>
          }
          contentLayers={
            <>
              {/* Left Intro & Right Role Overlay */}
              <Container
                size="xl"
                className="order-1 relative z-10 flex w-full max-w-[90rem] flex-col pt-7 pb-3 md:order-none md:my-auto md:py-16 pointer-events-none"
              >
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-4 lg:gap-8">
                  {/* Left Intro */}
                  <div className="pointer-events-auto flex min-w-0 flex-col items-start md:col-span-4 lg:col-span-4">
                    <HeroReveal delay={0.04} yOffset={10}>
                      <p className="mb-2 font-sans text-sm font-medium tracking-wide text-[#5EEAD4] sm:text-base">
                        Hello! I&apos;m
                      </p>
                    </HeroReveal>
                    <h1
                      id="hero-heading"
                      className="font-display text-[clamp(2rem,1.25rem+2.55vw,3.95rem)] font-bold uppercase leading-[0.94] tracking-[-0.025em] text-foreground"
                    >
                      <HeroLineMask delay={0.1}>{firstNameLine}</HeroLineMask>
                      <HeroLineMask delay={0.18}>{secondNameLine}</HeroLineMask>
                    </h1>
                  </div>

                  {/* Clear Center Lane reserved for the 3D Avatar on md+ */}
                  <div aria-hidden="true" className="hidden md:block md:col-span-4" />

                  {/* Right Role on md+ */}
                  <div className="pointer-events-auto hidden min-w-0 flex-col md:col-span-4 md:flex md:items-end md:text-right">
                    <HeroReveal delay={0.16} yOffset={10}>
                      <p className="mb-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-secondary lg:text-xs">
                        {PERSONAL_INFO.roleEyebrow}
                      </p>
                    </HeroReveal>
                    <p className="font-display text-[clamp(1.75rem,1.05rem+2.3vw,3.45rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em]">
                      <HeroLineMask delay={0.22}>
                        <GradientText variant="primary">
                          {PERSONAL_INFO.roleHeadlinePrimary}
                        </GradientText>
                      </HeroLineMask>
                      <HeroLineMask delay={0.3} className="text-foreground">
                        {PERSONAL_INFO.roleHeadlineSecondary}
                      </HeroLineMask>
                    </p>
                  </div>
                </div>
              </Container>

              {/* Mobile Role Block placed explicitly below the 3D Character */}
              <Container
                size="xl"
                className="order-3 relative z-10 w-full max-w-[90rem] pt-4 pb-3 md:hidden"
              >
                <div className="flex flex-col items-start">
                  <HeroReveal delay={0.1} yOffset={10}>
                    <p className="mb-1.5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-secondary">
                      {PERSONAL_INFO.roleEyebrow}
                    </p>
                  </HeroReveal>
                  <p className="font-display text-[clamp(1.75rem,1.1rem+3vw,2.5rem)] font-bold uppercase leading-[0.96] tracking-[-0.02em]">
                    <HeroLineMask delay={0.16}>
                      <GradientText variant="primary">
                        {PERSONAL_INFO.roleHeadlinePrimary}
                      </GradientText>
                    </HeroLineMask>
                    <HeroLineMask delay={0.24} className="text-foreground">
                      {PERSONAL_INFO.roleHeadlineSecondary}
                    </HeroLineMask>
                  </p>
                </div>
              </Container>

              {/* Bottom Corner Rails: Bottom-Left Vertical Socials & Bottom-Right Resume */}
              <Container
                size="xl"
                className="order-4 relative z-20 mt-auto w-full max-w-[90rem] pt-2 pb-8 md:pb-6 pointer-events-none"
              >
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <HeroReveal
                    delay={0.28}
                    yOffset={10}
                    className="pointer-events-auto flex flex-col items-start gap-2"
                  >
                    <div
                      aria-hidden="true"
                      className="hidden h-8 w-px bg-border-strong/70 md:ml-[1.1875rem] md:block"
                    />
                    <SocialLinks
                      links={PERSONAL_INFO.socials}
                      variant="minimal"
                      orientation="vertical"
                      showLabels={false}
                      immediate
                    />
                  </HeroReveal>

                  <HeroReveal
                    delay={0.32}
                    yOffset={10}
                    className="pointer-events-auto flex items-center"
                  >
                    {PERSONAL_INFO.resumeUrl ? (
                      <a
                        href={PERSONAL_INFO.resumeUrl}
                        download
                        className="group inline-flex min-h-10 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-foreground/90 transition-colors hover:text-secondary"
                      >
                        <span>RESUME</span>
                        <FileDown
                          aria-hidden="true"
                          className="size-4 text-secondary transition-transform group-hover:translate-y-0.5"
                        />
                      </a>
                    ) : (
                      <span
                        title="Verified CV PDF pending upload"
                        className="inline-flex min-h-10 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted/70"
                      >
                        <span>RESUME</span>
                        <FileDown
                          aria-hidden="true"
                          className="size-4 text-muted/60"
                        />
                        <span className="text-[0.625rem] tracking-[0.12em] text-secondary/75">
                          Pending PDF
                        </span>
                      </span>
                    )}
                  </HeroReveal>
                </div>
              </Container>
            </>
          }
        />
      </HeroPointerProvider>
    </section>
  );
}

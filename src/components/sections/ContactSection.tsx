"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import {
  AnimatedSection,
  CINEMATIC_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PERSONAL_INFO } from "@/data";

/**
 * Animated Contact section with sequential contact info cards, smooth input focus transitions,
 * and Motion-animated live validation/status feedback.
 */
export function ContactSection() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const hintId = useId();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handlePreviewSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(
      "Phase 1 layout preview: form submission will connect to a verified contact endpoint in a later phase.",
    );
  };

  return (
    <SectionWrapper id="contact" labelledby="contact-heading">
      <AnimatedSection>
        <Container size="xl">
          <SectionHeading
            id="contact-heading"
            eyebrow="06 // Connect"
            title="Get in"
            highlight="Touch"
            description="Contact architecture prepared for verified email delivery, social handles, and direct inquiries."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal variant="slideLeft" delay={0.08} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-surface/90 p-6 transition-colors hover:border-[#22D3EE]/40 sm:p-8">
                <StaggerContainer
                  staggerDelay={0.08}
                  delayChildren={0.1}
                  className="flex flex-col gap-4"
                >
                  <StaggerItem
                    variant="fadeUp"
                    className="flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="flex size-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-secondary">
                      <Mail aria-hidden="true" className="size-5" />
                    </span>
                    <Badge variant="secondary" mono>
                      Direct Channels
                    </Badge>
                  </StaggerItem>

                  <StaggerItem variant="fadeUp">
                    <h3 className="text-heading-3 font-semibold text-foreground">
                      {PERSONAL_INFO.fullName}
                    </h3>
                  </StaggerItem>
                  <StaggerItem variant="fadeUp">
                    <p className="text-sm leading-relaxed text-muted">
                      Verified contact email and profile URLs will be linked here once confirmed. Until then, placeholder statuses prevent broken outbound links.
                    </p>
                  </StaggerItem>

                  <StaggerItem
                    variant="scaleReveal"
                    className="rounded-xl border border-border bg-background/60 p-4 text-sm"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-muted">
                      Direct Email
                    </p>
                    <p className="mt-1 font-medium text-foreground">
                      {PERSONAL_INFO.email ?? "Pending verified address"}
                    </p>
                  </StaggerItem>
                </StaggerContainer>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                    Social Profiles
                  </p>
                  <SocialLinks links={PERSONAL_INFO.socials} />
                </div>
              </div>
            </Reveal>

            <Reveal variant="scaleReveal" delay={0.12} className="lg:col-span-7">
              <form
                onSubmit={handlePreviewSubmit}
                aria-describedby={hintId}
                className="flex flex-col gap-5 rounded-2xl border border-border bg-surface/90 p-6 transition-colors hover:border-[#8B5CF6]/40 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-heading-3 font-semibold text-foreground">
                    Inquiry Form Layout
                  </h3>
                  <Badge variant="outline" mono>
                    Phase 1 Preview
                  </Badge>
                </div>

                <p id={hintId} className="text-sm text-muted">
                  Accessible form structure ready for backend wiring; no messages are transmitted in Phase 1.
                </p>

                <StaggerContainer
                  staggerDelay={0.07}
                  delayChildren={0.12}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <StaggerItem variant="fadeUp" className="flex flex-col gap-2">
                    <label
                      htmlFor={nameId}
                      className="text-sm font-medium text-foreground"
                    >
                      Name
                    </label>
                    <input
                      id={nameId}
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      className="min-h-11 rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-all duration-200 focus:border-secondary focus:shadow-[0_0_0_3px_rgb(34_211_238_/_0.14)]"
                    />
                  </StaggerItem>

                  <StaggerItem variant="fadeUp" className="flex flex-col gap-2">
                    <label
                      htmlFor={emailId}
                      className="text-sm font-medium text-foreground"
                    >
                      Email
                    </label>
                    <input
                      id={emailId}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@domain.com"
                      required
                      className="min-h-11 rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-all duration-200 focus:border-secondary focus:shadow-[0_0_0_3px_rgb(34_211_238_/_0.14)]"
                    />
                  </StaggerItem>
                </StaggerContainer>

                <Reveal variant="fadeUp" delay={0.18} className="flex flex-col gap-2">
                  <label
                    htmlFor={messageId}
                    className="text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id={messageId}
                    name="message"
                    rows={4}
                    placeholder="Share project details or inquiry context..."
                    required
                    className="min-h-28 rounded-xl border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-all duration-200 focus:border-secondary focus:shadow-[0_0_0_3px_rgb(34_211_238_/_0.14)]"
                  />
                </Reveal>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    rightIcon={<Send className="size-4" />}
                  >
                    Test Form Preview
                  </Button>
                </div>

                <div aria-live="polite" className="min-h-6">
                  <AnimatePresence mode="wait">
                    {statusMessage ? (
                      <motion.p
                        key="status-preview"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                        className="rounded-xl border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2.5 text-sm text-[#A5F3FC]"
                      >
                        {statusMessage}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </form>
            </Reveal>
          </div>
        </Container>
      </AnimatedSection>
    </SectionWrapper>
  );
}

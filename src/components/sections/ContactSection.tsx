"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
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
 * Animated Contact section displaying verified phone, email, location, GitHub links,
 * one-click email clipboard copy, and an accessible direct email composer.
 */
export function ContactSection() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const hintId = useId();
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!PERSONAL_INFO.email || typeof navigator === "undefined") {
      return;
    }
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setStatusMessage(
        `Email address: ${PERSONAL_INFO.email} (clipboard permission blocked by browser).`,
      );
    }
  };

  const handleComposeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!PERSONAL_INFO.email) {
      return;
    }
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Opened your default mail client addressed to ${PERSONAL_INFO.email}.`,
    );
  };

  return (
    <SectionWrapper
      id="contact"
      labelledby="contact-heading"
      atmosphere="cyan-violet"
    >
      <AnimatedSection>
        <Container size="xl">
          <SectionHeading
            id="contact-heading"
            eyebrow="06 // Connect"
            title="Get in"
            highlight="Touch"
            description="Reach out directly by email, phone, or GitHub for full-stack software engineering roles and collaborative projects."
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
                      {PERSONAL_INFO.availability}
                    </p>
                  </StaggerItem>

                  <StaggerItem
                    variant="scaleReveal"
                    className="flex flex-col gap-3 rounded-xl border border-border bg-background/60 p-4 text-sm"
                  >
                    {PERSONAL_INFO.email ? (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-muted">
                            Email
                          </p>
                          <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            className="mt-0.5 inline-block font-medium text-foreground transition-colors hover:text-secondary"
                          >
                            {PERSONAL_INFO.email}
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-secondary/60 hover:text-foreground"
                        >
                          {copiedEmail ? (
                            <>
                              <Check
                                aria-hidden="true"
                                className="size-3.5 text-secondary"
                              />
                              <span className="text-secondary">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="size-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    ) : null}

                    {PERSONAL_INFO.phone ? (
                      <div className="border-t border-border/70 pt-3">
                        <p className="font-mono text-xs uppercase tracking-wider text-muted">
                          Phone
                        </p>
                        <a
                          href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                          className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-secondary"
                        >
                          <Phone
                            aria-hidden="true"
                            className="size-3.5 text-secondary"
                          />
                          <span>{PERSONAL_INFO.phone}</span>
                        </a>
                      </div>
                    ) : null}

                    {PERSONAL_INFO.location ? (
                      <div className="border-t border-border/70 pt-3">
                        <p className="font-mono text-xs uppercase tracking-wider text-muted">
                          Location
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-foreground/90">
                          <MapPin
                            aria-hidden="true"
                            className="size-3.5 text-secondary"
                          />
                          <span>{PERSONAL_INFO.location}</span>
                        </p>
                      </div>
                    ) : null}
                  </StaggerItem>
                </StaggerContainer>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                    Profiles
                  </p>
                  <SocialLinks links={PERSONAL_INFO.socials} />
                </div>
              </div>
            </Reveal>

            <Reveal variant="scaleReveal" delay={0.12} className="lg:col-span-7">
              <form
                onSubmit={handleComposeSubmit}
                aria-describedby={hintId}
                className="flex flex-col gap-5 rounded-2xl border border-border bg-surface/90 p-6 transition-colors hover:border-[#8B5CF6]/40 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-heading-3 font-semibold text-foreground">
                    Send Direct Inquiry
                  </h3>
                  <Badge variant="primary" mono>
                    Direct Mailto Composer
                  </Badge>
                </div>

                <p id={hintId} className="text-sm text-muted">
                  Completing this form prepares an addressed email draft in your local mail client to {PERSONAL_INFO.email}.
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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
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
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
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
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role, project, or collaboration details..."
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
                    Compose Email Inquiry
                  </Button>
                </div>

                <div aria-live="polite" className="min-h-6">
                  <AnimatePresence mode="wait">
                    {statusMessage ? (
                      <motion.p
                        key={statusMessage}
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

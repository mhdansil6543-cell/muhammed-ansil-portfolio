"use client";

import { useId, useState } from "react";
import { Mail, Send } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PERSONAL_INFO } from "@/data";

/**
 * Phase 1 Contact section combining channel placeholders and an accessible
 * preview inquiry form without claiming active backend delivery yet.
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
      <Container size="xl">
        <SectionHeading
          id="contact-heading"
          eyebrow="06 // Connect"
          title="Get in"
          highlight="Touch"
          description="Contact architecture prepared for verified email delivery, social handles, and direct inquiries."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface/90 p-6 sm:p-8 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex size-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-secondary">
                  <Mail aria-hidden="true" className="size-5" />
                </span>
                <Badge variant="secondary" mono>
                  Direct Channels
                </Badge>
              </div>

              <h3 className="text-heading-3 font-semibold text-foreground">
                {PERSONAL_INFO.fullName}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Verified contact email and profile URLs will be linked here once confirmed. Until then, placeholder statuses prevent broken outbound links.
              </p>

              <div className="rounded-xl border border-border bg-background/60 p-4 text-sm">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  Direct Email
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {PERSONAL_INFO.email ?? "Pending verified address"}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Social Profiles
              </p>
              <SocialLinks links={PERSONAL_INFO.socials} />
            </div>
          </div>

          <form
            onSubmit={handlePreviewSubmit}
            aria-describedby={hintId}
            className="flex flex-col gap-5 rounded-2xl border border-border bg-surface/90 p-6 sm:p-8 lg:col-span-7"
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

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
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
                  className="min-h-11 rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-secondary"
                />
              </div>

              <div className="flex flex-col gap-2">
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
                  className="min-h-11 rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-secondary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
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
                className="min-h-28 rounded-xl border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-secondary"
              />
            </div>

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
              {statusMessage ? (
                <p className="rounded-xl border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2.5 text-sm text-[#A5F3FC]">
                  {statusMessage}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </Container>
    </SectionWrapper>
  );
}

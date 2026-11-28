"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { FileDown, Mail, MapPin, Phone, Printer, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  SKILLS_DATA,
} from "@/data";

function isOutsideRect(
  clientX: number,
  clientY: number,
  rect: DOMRect,
): boolean {
  return (
    clientX < rect.left ||
    clientX > rect.right ||
    clientY < rect.top ||
    clientY > rect.bottom
  );
}

/**
 * Interactive Hero Resume control opening an accessible native `<dialog>` formatted
 * from Muhammed Ansil M's verified CV details with Print / Save-to-PDF support.
 */
export function ResumeDialogTrigger() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const openModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }
    dialog.showModal();
  }, []);

  const closeModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const handlePrint = useCallback(() => {
    if (typeof window !== "undefined") {
      window.print();
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      pressedOutsideRef.current = isOutsideRect(
        event.clientX,
        event.clientY,
        dialog.getBoundingClientRect(),
      );
    };
    const onPointerUp = (event: PointerEvent) => {
      if (
        pressedOutsideRef.current &&
        isOutsideRect(
          event.clientX,
          event.clientY,
          dialog.getBoundingClientRect(),
        )
      ) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  if (PERSONAL_INFO.resumeUrl) {
    return (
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
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
        className="group inline-flex min-h-10 items-center gap-2 rounded-lg px-2 py-1 font-mono text-xs font-medium uppercase tracking-[0.18em] text-foreground/90 transition-colors hover:text-secondary"
      >
        <span>RESUME</span>
        <FileDown
          aria-hidden="true"
          className="size-4 text-secondary transition-transform group-hover:translate-y-0.5"
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="portfolio-modal"
      >
        <div className="flex max-h-[calc(100dvh-3rem)] flex-col overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
            <div>
              <h1
                id={titleId}
                className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl"
              >
                {PERSONAL_INFO.fullName} — Curriculum Vitae
              </h1>
              <p className="font-mono text-xs text-secondary">
                {PERSONAL_INFO.portfolioTitle}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-secondary/60"
              >
                <Printer aria-hidden="true" className="size-3.5 text-secondary" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                autoFocus
                onClick={closeModal}
                aria-label="Close resume dialog"
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border-strong bg-background text-foreground transition-colors hover:border-secondary/60"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-muted">
            <div className="flex flex-wrap gap-4 border-b border-border/80 pb-4 font-mono text-xs">
              {PERSONAL_INFO.location ? (
                <span className="inline-flex items-center gap-1.5 text-foreground/90">
                  <MapPin aria-hidden="true" className="size-3.5 text-secondary" />
                  {PERSONAL_INFO.location}
                </span>
              ) : null}
              {PERSONAL_INFO.phone ? (
                <span className="inline-flex items-center gap-1.5 text-foreground/90">
                  <Phone aria-hidden="true" className="size-3.5 text-secondary" />
                  {PERSONAL_INFO.phone}
                </span>
              ) : null}
              {PERSONAL_INFO.email ? (
                <span className="inline-flex items-center gap-1.5 text-foreground/90">
                  <Mail aria-hidden="true" className="size-3.5 text-secondary" />
                  {PERSONAL_INFO.email}
                </span>
              ) : null}
            </div>

            <section className="mt-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                Professional Summary
              </h2>
              <p className="mt-1.5 text-sm text-foreground/90">
                {PERSONAL_INFO.aboutSummary}
              </p>
            </section>

            <section className="mt-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                Technical Skills
              </h2>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SKILLS_DATA.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl border border-border/80 bg-background/50 p-3"
                  >
                    <p className="font-medium text-foreground">{group.title}</p>
                    <p className="mt-1 text-xs text-muted">
                      {group.items.map((i) => i.name).join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                Experience
              </h2>
              <div className="mt-2 flex flex-col gap-3">
                {EXPERIENCE_DATA.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-xl border border-border/80 bg-background/50 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-foreground">
                        {exp.role} — {exp.organization}
                      </p>
                      <Badge variant="outline" mono>
                        {exp.period}
                      </Badge>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 ps-4 text-xs text-muted">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                Key Software Engineering Projects
              </h2>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROJECTS_DATA.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-border/80 bg-background/50 p-3"
                  >
                    <p className="font-medium text-foreground">{proj.title}</p>
                    <p className="mt-1 font-mono text-[0.6875rem] text-secondary">
                      {proj.tags.join(" · ")}
                    </p>
                    <p className="mt-1.5 text-xs text-muted">{proj.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                  Education
                </h2>
                <ul className="mt-2 space-y-2 text-xs">
                  {EDUCATION_DATA.map((edu) => (
                    <li key={edu.id}>
                      <p className="font-medium text-foreground">{edu.degree}</p>
                      <p className="text-muted">
                        {edu.institution} ({edu.period})
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                  Certifications & Languages
                </h2>
                <ul className="mt-2 space-y-1 text-xs text-muted">
                  {CERTIFICATIONS_DATA.map((c) => (
                    <li key={c.id}>
                      {c.title}
                      {c.issuer ? ` — ${c.issuer}` : ""}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-foreground/90">
                  Languages:{" "}
                  {PERSONAL_INFO.languages
                    .map((l) =>
                      l.proficiency
                        ? `${l.language} (${l.proficiency})`
                        : l.language,
                    )
                    .join(", ")}
                </p>
              </div>
            </section>
          </div>
        </div>
      </dialog>
    </>
  );
}

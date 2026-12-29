import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import {
  EDUCATION,
  EXPERIENCE,
  FOCUS_DISCIPLINES,
  SITE_PROFILE,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Print-friendly engineering résumé overview.",
};

export default function ResumePage() {
  return (
    <article className="arch-container py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
        <div>
          <p className="type-meta text-signal">[05.RÉSUMÉ] — Curriculum Vitae</p>
          <h1 className="type-display mt-3 text-ink">{SITE_PROFILE.name}</h1>
          <p className="mt-2 text-sm text-ink-secondary">{SITE_PROFILE.role}</p>
          <p className="mt-1 text-xs text-ink-muted">
            {SITE_PROFILE.location} · {SITE_PROFILE.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {SITE_PROFILE.resumePdfUrl ? (
            <a
              href={SITE_PROFILE.resumePdfUrl}
              download
              className="no-print type-meta border border-signal bg-signal px-4 py-2 text-canvas hover:bg-transparent hover:text-signal"
            >
              Download PDF
            </a>
          ) : (
            <span className="no-print type-meta border border-hairline px-3 py-2 text-ink-muted">
              PDF [PLACEHOLDER]
            </span>
          )}
          <PrintButton />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Summary
            </h2>
            <p className="mt-4 max-w-[var(--measure-prose)] text-base leading-relaxed text-ink-secondary">
              {SITE_PROFILE.statement}
            </p>
          </section>

          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Education
            </h2>
            <div className="mt-4 space-y-6">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl text-ink">
                      {edu.degree}
                    </h3>
                    <span className="type-meta text-ink-muted">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {edu.institution}
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">{edu.notes}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Experience &amp; Open Source
            </h2>
            <div className="mt-4 space-y-6">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl text-ink">
                      {exp.role}
                    </h3>
                    <span className="type-meta text-ink-muted">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {exp.organization}
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">{exp.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-hairline lg:pl-8">
          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Core Areas
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOCUS_DISCIPLINES.map((area) => (
                <li key={area.index} className="text-sm text-ink-secondary">
                  <span className="mr-2 font-mono text-xs text-ink-muted">
                    {area.index}
                  </span>
                  {area.name}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Public Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {SITE_PROFILE.socialLinks.map((link) => (
                <li key={link.label}>
                  <span className="block type-meta text-ink-muted">
                    {link.label}
                  </span>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4 hover:text-signal"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <span>{link.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </article>
  );
}

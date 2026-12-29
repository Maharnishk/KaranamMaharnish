import type { Metadata } from "next";
import { PrintButton } from "@/components/print-button";
import { PROJECTS } from "@/content/projects";
import {
  EDUCATION,
  EXPERIENCE,
  FOCUS_DISCIPLINES,
  SKILLS,
  SITE_PROFILE,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Print-friendly engineering résumé overview.",
  openGraph: {
    title: "Résumé | Karanam Maharnish",
    description:
      "Karanam Maharnish — Cybersecurity Engineering Student. Education, projects, and technical skills.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function ResumePage() {
  return (
    <article className="arch-container py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
        <div>
          <p className="type-meta text-signal">[04.RÉSUMÉ] — Curriculum Vitae</p>
          <h1 className="type-display mt-3 text-ink">{SITE_PROFILE.fullName}</h1>
          <p className="mt-2 text-sm text-ink-secondary">{SITE_PROFILE.role}</p>
          <p className="mt-1 text-xs text-ink-muted">
            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className="underline underline-offset-4 hover:text-signal"
            >
              {SITE_PROFILE.email}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {SITE_PROFILE.resumePdfUrl && (
            <a
              href={SITE_PROFILE.resumePdfUrl}
              download
              className="no-print type-meta border border-signal bg-signal px-4 py-2 text-canvas hover:bg-transparent hover:text-signal"
            >
              Download PDF
            </a>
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
              {SITE_PROFILE.resumeSummary}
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
                  {edu.notes && (
                    <p className="mt-2 text-sm text-ink-muted">{edu.notes}</p>
                  )}
                  {edu.cgpa && (
                    <p className="mt-2 text-sm text-ink-muted">CGPA: {edu.cgpa}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Projects
            </h2>
            <div className="mt-4 space-y-6">
              {PROJECTS.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl text-ink">
                      {project.title}
                    </h3>
                    <span className="type-meta text-ink-muted">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {project.thesis}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {project.annotation}
                  </p>
                  <p className="mt-2 font-mono text-xs text-ink-muted">
                    {project.stack.join(" · ")}
                  </p>
                  {project.repoUrl && (
                    <p className="mt-1 text-xs">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline underline-offset-4 hover:text-signal"
                      >
                        Repository ↗
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {EXPERIENCE.length > 0 && (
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
          )}
        </div>

        <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-hairline lg:pl-8">
          <section>
            <h2 className="type-meta border-b border-hairline pb-2 text-signal">
              Technical Skills
            </h2>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="type-meta text-ink-muted">Independent</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {SKILLS.flatMap((g) => g.independent).join(" · ")}
                </dd>
              </div>
              <div>
                <dt className="type-meta text-ink-muted">Used with assistance</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {SKILLS.flatMap((g) => g.assisted).join(" · ")}
                </dd>
              </div>
              <div>
                <dt className="type-meta text-ink-muted">Currently learning</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {SKILLS.flatMap((g) => g.learning).join(" · ")}
                </dd>
              </div>
            </dl>
          </section>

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

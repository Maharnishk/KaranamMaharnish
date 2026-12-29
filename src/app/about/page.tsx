import type { Metadata } from "next";
import Link from "next/link";
import {
  ABOUT_CONTENT,
  EDUCATION,
  EXPERIENCE,
  SKILLS,
  SITE_PROFILE,
} from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, engineering principles, and technical toolkit of Karanam Maharnish.",
  openGraph: {
    title: "About | Karanam Maharnish",
    description:
      "Beyond the product: why cybersecurity, how Karanam Maharnish thinks about security engineering, principles, and toolkit.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const PROSE_SECTIONS = [
  { label: "Why cybersecurity?", paragraphs: ABOUT_CONTENT.whyCybersecurity },
  { label: "How I think", paragraphs: ABOUT_CONTENT.howIThink },
  { label: "What I'm exploring", paragraphs: [ABOUT_CONTENT.exploring] },
  { label: "Looking forward", paragraphs: ABOUT_CONTENT.lookingForward },
] as const;

export default function AboutPage() {
  return (
    <div className="arch-container py-12 sm:py-16">
      <header className="grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="type-meta text-signal">[02.ABOUT] — Profile</p>
          <h1 className="type-display mt-3 text-ink">
            Beyond the <span className="italic">product.</span>
          </h1>
          <p className="mt-6 max-w-[var(--measure-prose)] text-lg leading-relaxed text-ink-secondary">
            {ABOUT_CONTENT.intro}
          </p>
        </div>

        <aside className="border-t border-hairline pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="type-meta text-ink-muted">Track</p>
          <p className="mt-1 text-sm text-ink">{SITE_PROFILE.role}</p>
          <p className="mt-4 type-meta text-ink-muted">Education</p>
          <p className="mt-1 text-sm text-ink-secondary">
            B.Tech — Cyber Security
            <br />
            S.R.M University · Expected 2028
          </p>
          <p className="mt-4 type-meta text-ink-muted">Availability</p>
          <p className="mt-1 text-sm text-ink-secondary">
            {SITE_PROFILE.availability}
          </p>
        </aside>
      </header>

      {/* Narrative sections */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 border-b border-hairline py-12 sm:py-16 lg:grid-cols-2">
        {PROSE_SECTIONS.map((section) => (
          <section key={section.label}>
            <h2 className="type-meta text-signal">{section.label}</h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="text-base leading-relaxed text-ink-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Engineering principles */}
      <section className="border-b border-hairline py-12 sm:py-16">
        <h2 className="type-meta text-signal">Engineering Principles</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {ABOUT_CONTENT.principles.map((principle) => (
            <div key={principle.index} className="border-t border-hairline pt-4">
              <span className="type-meta text-ink-muted">{principle.index}</span>
              <h3 className="mt-3 font-display text-2xl text-ink">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical toolkit */}
      <section className="border-b border-hairline py-12 sm:py-16">
        <h2 className="type-meta text-signal">Technical Toolkit</h2>
        <p className="mt-4 max-w-[var(--measure-prose)] text-sm leading-relaxed text-ink-muted">
          A self-assessed index. Technologies marked as used with assistance
          appear in project stacks without implying independent proficiency;
          learning areas are currently being studied.
        </p>
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {SKILLS.map((group) => (
            <div
              key={group.index}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="sm:col-span-3">
                <span className="type-meta text-ink-muted">{group.index}</span>
                <h3 className="mt-1 font-display text-xl text-ink">{group.title}</h3>
              </div>
              <dl className="space-y-2 sm:col-span-9">
                {group.independent.length > 0 && (
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <dt className="type-meta w-32 shrink-0 text-ink-muted">Independent</dt>
                    <dd className="text-sm text-ink-secondary">
                      {group.independent.join(" · ")}
                    </dd>
                  </div>
                )}
                {group.assisted.length > 0 && (
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <dt className="type-meta w-32 shrink-0 text-ink-muted">With assistance</dt>
                    <dd className="text-sm text-ink-secondary">
                      {group.assisted.join(" · ")}
                    </dd>
                  </div>
                )}
                {group.learning.length > 0 && (
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <dt className="type-meta w-32 shrink-0 text-ink-muted">Learning</dt>
                    <dd className="text-sm text-ink-secondary">
                      {group.learning.join(" · ")}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Education (+ experience when supplied) */}
      <section className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-2">
        <div>
          <h2 className="type-meta text-signal">Education</h2>
          <div className="mt-6 divide-y divide-hairline border-y border-hairline">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="py-5">
                <span className="type-meta text-ink-muted">{edu.period}</span>
                <h3 className="mt-2 font-display text-2xl text-ink">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {edu.institution}
                </p>
                {edu.notes && (
                  <p className="mt-2 text-sm text-ink-muted">{edu.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {EXPERIENCE.length > 0 && (
          <div>
            <h2 className="type-meta text-signal">Experience &amp; Contributions</h2>
            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              {EXPERIENCE.map((exp) => (
                <div key={exp.role} className="py-5">
                  <span className="type-meta text-ink-muted">{exp.period}</span>
                  <h3 className="mt-2 font-display text-2xl text-ink">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {exp.organization}
                  </p>
                  <p className="mt-2 text-sm text-ink-muted">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-start gap-3">
          <Link
            href="/now"
            className="type-meta border border-ink px-4 py-2 text-ink hover:bg-ink hover:text-canvas"
          >
            Read Now
          </Link>
          <Link
            href="/resume"
            className="type-meta border border-hairline-strong px-4 py-2 text-ink-secondary hover:border-signal hover:text-signal"
          >
            Résumé
          </Link>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  ABOUT_CONTENT,
  EDUCATION,
  EXPERIENCE,
  FOCUS_DISCIPLINES,
  SITE_PROFILE,
} from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, engineering values, and areas of interest.",
};

export default function AboutPage() {
  return (
    <div className="arch-container py-12 sm:py-16">
      <header className="grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="type-meta text-signal">[03.ABOUT] — Profile</p>
          <h1 className="type-display mt-3 text-ink">
            Engineering with <span className="italic">intent.</span>
          </h1>
          <p className="mt-6 max-w-[var(--measure-prose)] text-lg leading-relaxed text-ink-secondary">
            {ABOUT_CONTENT.intro}
          </p>
        </div>

        <aside className="border-t border-hairline pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="type-meta text-ink-muted">Track</p>
          <p className="mt-1 text-sm text-ink">{SITE_PROFILE.role}</p>
          <p className="mt-4 type-meta text-ink-muted">Location</p>
          <p className="mt-1 text-sm text-ink-secondary">
            {SITE_PROFILE.location}
          </p>
        </aside>
      </header>

      {/* Values */}
      <section className="border-b border-hairline py-12 sm:py-16">
        <h2 className="type-meta text-signal">Guiding Principles</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {ABOUT_CONTENT.values.map((val) => (
            <div key={val.index} className="border-t border-hairline pt-4">
              <span className="type-meta text-ink-muted">{val.index}</span>
              <h3 className="mt-3 font-display text-2xl text-ink">
                {val.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {val.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Experience */}
      <section className="grid grid-cols-1 gap-12 border-b border-hairline py-12 sm:py-16 lg:grid-cols-2">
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
                <p className="mt-2 text-sm text-ink-muted">{edu.notes}</p>
              </div>
            ))}
          </div>
        </div>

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
      </section>

      {/* Disciplines & Goals */}
      <section className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="type-meta text-signal">Current Goals</h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {ABOUT_CONTENT.goals}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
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
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          {FOCUS_DISCIPLINES.map((area) => (
            <div key={area.index} className="border-t border-hairline pt-4">
              <span className="type-meta text-ink-muted">{area.index}</span>
              <h3 className="mt-2 font-display text-xl text-ink">
                {area.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {area.note}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

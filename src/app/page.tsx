import Link from "next/link";
import { ProjectIndex } from "@/components/project-index";
import { PROJECTS } from "@/content/projects";
import { FOCUS_DISCIPLINES, NOW_DATA, SITE_PROFILE } from "@/content/site";

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_PROFILE.fullName,
  alternateName: SITE_PROFILE.name,
  jobTitle: SITE_PROFILE.role,
  description: SITE_PROFILE.positioningHeadline,
  email: `mailto:${SITE_PROFILE.email}`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "S.R.M University" },
  sameAs: SITE_PROFILE.socialLinks
    .map((link) => link.href)
    .filter((href): href is string => Boolean(href)),
  knowsAbout: FOCUS_DISCIPLINES.map((area) => area.name),
};

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* Editorial Neo-Brutalist Hero — balanced above-the-fold composition */}
      <section className="arch-container pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <span className="type-meta text-ink-muted">
            [00.00] — Digital Engineering Monograph
          </span>
          <span className="type-meta text-signal">
            {SITE_PROFILE.availability}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="spec-enter lg:col-span-8">
            <h1
              aria-label={SITE_PROFILE.fullName}
              className="font-display text-[clamp(3.8rem,10.8vw,9.2rem)] leading-[0.86] tracking-[-0.03em] text-ink"
            >
              {SITE_PROFILE.fullName.split(" ").map((word) => (
                <span key={word} className="block" aria-hidden="true">
                  {word}
                </span>
              ))}
            </h1>
            <p className="mt-3 font-display text-[clamp(1.7rem,3.4vw,3.1rem)] italic leading-[1.04] text-ink-secondary">
              {SITE_PROFILE.positioningHeadline}
            </p>
          </div>

          <div className="spec-enter-delay flex flex-col justify-end border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[15px] leading-relaxed text-ink-secondary">
              {SITE_PROFILE.statement}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/work"
                className="type-nav border border-signal bg-signal px-4 py-2.5 text-canvas transition-colors hover:bg-transparent hover:text-signal"
              >
                Selected Work
              </Link>
              <Link
                href="/resume"
                className="type-nav border border-ink px-4 py-2.5 text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                Résumé
              </Link>
              <Link
                href="/contact"
                className="type-nav border border-hairline-strong px-4 py-2.5 text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="spec-line mt-10 grid grid-cols-1 gap-2 border-t border-hairline pt-4 sm:grid-cols-2 sm:items-center">
          <span className="type-meta text-ink-muted">{SITE_PROFILE.role}</span>
          <span className="type-meta text-ink-muted sm:text-right">
            B.Tech — Cyber Security · S.R.M University · Expected 2028
          </span>
        </div>
      </section>

      {/* Expandable Selected Engineering Index */}
      <section id="work" className="border-t border-hairline">
        <div className="arch-container py-12 sm:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
            <h2 className="type-meta text-signal">
              [01.WORK] — Selected Engineering Index
            </h2>
            <Link
              href="/work"
              className="type-meta text-ink-secondary underline underline-offset-4 hover:text-signal"
            >
              View Full Archive ↗
            </Link>
          </div>

          <ProjectIndex
            projects={featuredProjects}
            defaultExpandedSlug={featuredProjects[0]?.slug ?? null}
          />
        </div>
      </section>

      {/* Inverted Polarity Band — Engineering Disciplines */}
      <section id="disciplines" className="spec-inverted">
        <div className="arch-container py-16 sm:py-20">
          <h2 className="type-meta spec-inverted-muted">
            [02.DISCIPLINES] — Engineering Axes
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {FOCUS_DISCIPLINES.map((area) => (
              <div
                key={area.index}
                className="spec-inverted-border border-t pt-5"
              >
                <span className="type-meta spec-inverted-muted">
                  {area.index}
                </span>
                <h3 className="mt-3 font-display text-3xl leading-tight">
                  {area.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed spec-inverted-muted">
                  {area.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Now & Contact asymmetrical closing */}
      <section
        id="now"
        className="arch-container grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <h2 className="type-meta text-signal">[03.NOW]</h2>
          <p className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.95] text-ink">
            In <span className="italic">progress.</span>
          </p>
          <p className="mt-3 type-meta text-ink-muted">
            Updated {NOW_DATA.updatedAt}
          </p>
          <Link
            href="/now"
            className="mt-5 inline-block type-meta text-ink-secondary underline underline-offset-4 hover:text-signal"
          >
            Read Now Page ↗
          </Link>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {NOW_DATA.items.map((item) => (
              <li
                key={item.category}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="type-meta text-ink-muted sm:col-span-3">
                  {item.category}
                </span>
                <span className="text-sm leading-relaxed text-ink-secondary sm:col-span-9">
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="type-meta text-ink-muted">Direct Contact</p>
              <p className="mt-1 text-base text-ink">{SITE_PROFILE.email}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="type-meta border border-ink px-4 py-2 text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                Contact
              </Link>
              <Link
                href="/resume"
                className="type-meta border border-hairline-strong px-4 py-2 text-ink-secondary transition-colors hover:border-signal hover:text-signal"
              >
                Résumé
              </Link>
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
    </>
  );
}

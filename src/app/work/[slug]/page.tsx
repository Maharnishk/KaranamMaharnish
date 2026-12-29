import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { PROJECTS, getProjectBySlug } from "@/content/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.thesis,
    openGraph: {
      title: `${project.title} | Karanam Maharnish`,
      description: project.thesis,
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

const SECTION_DEFS = [
  { key: "overview", num: "01", title: "Project Overview" },
  { key: "problem", num: "02", title: "Problem Statement" },
  { key: "motivation", num: "03", title: "Motivation" },
  { key: "architecture", num: "04", title: "Architecture" },
  { key: "decisions", num: "05", title: "Technical Decisions" },
  { key: "challenges", num: "06", title: "Implementation Challenges" },
  { key: "securityConsiderations", num: "07", title: "Security Considerations" },
  { key: "testingAndVerification", num: "08", title: "Testing & Verification" },
  { key: "outcomes", num: "09", title: "Outcomes" },
  { key: "lessonsLearned", num: "10", title: "Lessons Learned" },
] as const;

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="arch-container py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <Link
          href="/work"
          className="type-meta text-ink-secondary transition-colors hover:text-signal"
        >
          ← Back to Work Index
        </Link>
        <span className="type-meta text-ink-muted">
          {project.code} · {project.status}
          {project.year ? ` · ${project.year}` : ""}
        </span>
      </div>

      {/* Editorial case-study header */}
      <header className="grid grid-cols-1 gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="type-meta text-signal">{project.domains.join(" · ")}</p>
          <h1 className="type-display mt-3 text-ink">{project.title}</h1>
          <p className="mt-5 max-w-[var(--measure-prose)] text-lg leading-relaxed text-ink-secondary">
            {project.thesis}
          </p>
        </div>

        <aside className="border-t border-hairline pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <dl className="space-y-3">
            <div>
              <dt className="type-meta text-ink-muted">Stack</dt>
              <dd className="mt-1 font-mono text-xs text-ink">
                {project.stack.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="type-meta text-ink-muted">Links</dt>
              <dd className="mt-1 flex flex-wrap gap-4 text-xs">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-4 hover:text-signal"
                  >
                    Repository ↗
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline underline-offset-4 hover:text-signal"
                  >
                    Live Demo ↗
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </aside>
      </header>

      {/* Interactive system diagram when present */}
      {project.diagram && (
        <section className="my-12">
          <ArchitectureDiagram idPrefix={`case-${project.slug}`} data={project.diagram} />
          <p className="mt-3 text-xs italic text-ink-muted">
            {project.annotation}
          </p>
        </section>
      )}

      {/* Editorial 2-column monograph body (Prototype A discipline) */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="hidden lg:sticky lg:top-20 lg:col-span-3 lg:block lg:self-start">
          <p className="type-meta text-signal">Sections</p>
          <nav aria-label="Case study sections" className="mt-4 space-y-2">
            {SECTION_DEFS.filter((section) => project.sections[section.key]).map((section) => (
              <a
                key={section.key}
                href={`#${section.key}`}
                className="flex min-h-9 items-center gap-2.5 text-[13px] text-ink-secondary transition-colors hover:text-ink"
              >
                <span className="font-mono text-xs text-ink-muted">
                  {section.num}
                </span>
                <span>{section.title}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div className="space-y-10 lg:col-span-9">
          {SECTION_DEFS.filter((section) => project.sections[section.key]).map((section) => (
            <section
              key={section.key}
              id={section.key}
              className="scroll-mt-24 border-t border-hairline pt-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="type-meta text-signal">{section.num}</span>
                <h2 className="font-display text-3xl leading-tight text-ink">
                  {section.title}
                </h2>
              </div>
              <p className="mt-4 max-w-[var(--measure-prose)] text-base leading-relaxed text-ink-secondary">
                {project.sections[section.key]}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

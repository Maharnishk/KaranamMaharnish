import type { Metadata } from "next";
import { ProjectIndex } from "@/components/project-index";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Editorial archive of software engineering, cybersecurity, systems, and open-source projects.",
};

export default function WorkPage() {
  return (
    <section className="arch-container py-12 sm:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="type-meta text-signal">[01.WORK] — Engineering Archive</p>
        <h1 className="type-display mt-3 text-ink">Selected Work</h1>
        <p className="mt-5 max-w-[var(--measure-prose)] text-base leading-relaxed text-ink-secondary">
          Expand any entry to preview its thesis, stack, and interactive trust
          boundary diagram, or open its dedicated case study. Records below are
          explicitly marked template placeholders awaiting Phase 4 content.
        </p>
      </div>

      <div className="mt-8">
        <ProjectIndex
          projects={PROJECTS}
          defaultExpandedSlug={PROJECTS[0]?.slug ?? null}
        />
      </div>
    </section>
  );
}

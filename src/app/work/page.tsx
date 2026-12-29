import type { Metadata } from "next";
import { ProjectIndex } from "@/components/project-index";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Editorial archive of software engineering, cybersecurity, systems, and open-source projects.",
  openGraph: {
    title: "Work | Karanam Maharnish",
    description:
      "ORBITAL, reclaim, PhishDec, and SteganoTool — independent cybersecurity and software projects with engineering case studies.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function WorkPage() {
  return (
    <section className="arch-container py-12 sm:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="type-meta text-signal">[01.WORK] — Engineering Archive</p>
        <h1 className="type-display mt-3 text-ink">Selected Work</h1>
        <p className="mt-5 max-w-[var(--measure-prose)] text-base leading-relaxed text-ink-secondary">
          Expand any entry to preview its thesis, stack, and interactive
          architecture diagram, or open its dedicated case study.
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

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import type { ProjectEntry } from "@/lib/types";

interface ProjectIndexProps {
  projects: readonly ProjectEntry[];
  defaultExpandedSlug?: string | null;
}

export function ProjectIndex({
  projects,
  defaultExpandedSlug = null,
}: ProjectIndexProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    defaultExpandedSlug
  );

  function toggleRow(slug: string) {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  }

  return (
    <div className="border-t border-hairline">
      {projects.map((project, idx) => {
        const isExpanded = expandedSlug === project.slug;
        const panelId = `project-panel-${project.slug}`;

        return (
          <article
            key={project.slug}
            data-expanded={isExpanded}
            className={`spec-kinetic-row border-b border-hairline ${
              isExpanded ? "bg-raised/45" : "hover:bg-raised/30"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleRow(project.slug)}
              aria-expanded={isExpanded}
              aria-controls={panelId}
              className="flex w-full flex-col gap-2 py-6 text-left md:flex-row md:items-baseline md:justify-between md:py-7"
            >
              <div className="flex items-baseline gap-4 sm:gap-7">
                <span className="type-meta text-ink-muted">0{idx + 1}</span>
                <span className="font-display text-[clamp(1.9rem,4.3vw,3.65rem)] leading-[0.95] tracking-[-0.02em] text-ink">
                  {project.title}
                </span>
              </div>

              <div className="flex items-center gap-5 md:pr-2">
                <span className="type-meta text-ink-secondary">
                  {project.domain}
                </span>
                <span className="type-meta text-ink-muted">{project.year}</span>
                <span
                  aria-hidden="true"
                  className="type-meta w-4 text-right text-signal"
                >
                  {isExpanded ? "−" : "+"}
                </span>
              </div>
            </button>

            {isExpanded && (
              <div
                id={panelId}
                className="spec-expand grid grid-cols-1 gap-8 pb-9 pt-2 lg:grid-cols-12 lg:pl-12"
              >
                <div className="flex flex-col justify-between lg:col-span-4">
                  <div>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {project.thesis}
                    </p>
                    <p className="mt-4 type-meta text-ink-muted">
                      {project.code} · {project.status} ·{" "}
                      {project.stack.join(" / ")}
                    </p>
                    <p className="mt-4 border-l border-signal pl-3 text-xs italic leading-relaxed text-ink-muted">
                      {project.annotation}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-hairline pt-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="type-meta text-ink underline underline-offset-4 hover:text-signal"
                    >
                      Read Case Study ↗
                    </Link>
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-meta text-ink-secondary hover:text-ink"
                      >
                        Repository ↗
                      </a>
                    ) : (
                      <span className="type-meta text-ink-muted">
                        Repo [PLACEHOLDER]
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  {project.diagram ? (
                    <ArchitectureDiagram
                      idPrefix={project.slug}
                      data={project.diagram}
                    />
                  ) : (
                    <div className="border border-hairline bg-canvas p-6">
                      <p className="type-meta text-signal">
                        Case Study Structure
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        Full engineering write-up template covering problem
                        statement, architecture decisions, security
                        considerations, testing, and lessons learned.
                      </p>
                      <p className="mt-4 type-meta text-ink-muted">
                        Domains: {project.domains.join(" · ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

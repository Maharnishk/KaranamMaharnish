"use client";

import { useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DEMO_FOCUS_AREAS,
  DEMO_IDENTITY,
  DEMO_NOW,
  DEMO_PROJECTS,
  type DemoProject,
} from "../demo-data";

const DOMAINS = ["All", "Cybersecurity", "Systems", "Software Eng", "Open Source"] as const;

export function SystemsPrototype() {
  const [selectedDomain, setSelectedDomain] = useState<(typeof DOMAINS)[number]>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(DEMO_PROJECTS[0]?.id ?? "p1");
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    DEMO_PROJECTS[0]?.architectureNodes[0]?.id ?? "ingress"
  );

  const visibleProjects =
    selectedDomain === "All"
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.domains.includes(selectedDomain));

  const activeProject: DemoProject =
    DEMO_PROJECTS.find((p) => p.id === selectedProjectId) ?? DEMO_PROJECTS[0]!;

  const activeNode =
    activeProject.architectureNodes.find((n) => n.id === selectedNodeId) ??
    activeProject.architectureNodes[0]!;

  function selectProject(project: DemoProject) {
    setSelectedProjectId(project.id);
    setSelectedNodeId(project.architectureNodes[0]?.id ?? "");
  }

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      {/* Subtle fixed blueprint coordinate background */}
      <div
        aria-hidden="true"
        className="proto-sys-grid pointer-events-none fixed inset-0 z-0"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Compact structural specification top bar */}
        <header className="sticky top-0 z-20 border-b border-hairline bg-canvas/95 backdrop-blur-[2px]">
          <div className="mx-auto flex max-w-[96rem] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-signal" aria-hidden="true" />
              <span className="type-meta text-ink">
                maharnish
                <span className="text-ink-muted"> / spec / proto-b</span>
              </span>
            </div>

            <nav aria-label="Prototype B sections" className="flex flex-wrap items-center gap-4">
              <a href="#inspector" className="type-meta text-ink-secondary hover:text-ink">
                Inspector
              </a>
              <a href="#ledger" className="type-meta text-ink-secondary hover:text-ink">
                Ledger
              </a>
              <a href="#domains" className="type-meta text-ink-secondary hover:text-ink">
                Domains
              </a>
              <Link href="/resume" className="type-meta text-ink-secondary hover:text-signal">
                Résumé
              </Link>
              <Link href="/contact" className="type-meta text-ink-secondary hover:text-signal">
                Contact
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        {/* Architectural quadrant hero */}
        <section className="border-b border-hairline">
          <div className="mx-auto grid max-w-[96rem] grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-hairline px-5 py-12 sm:px-8 lg:col-span-8 lg:border-b-0 lg:border-r lg:py-16">
              <p className="type-meta text-signal">Proto B · The Systems Interface</p>
              <h1 className="mt-4 font-sans text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
                Maharnish
                <span className="mt-2 block font-mono text-[clamp(1rem,1.6vw,1.35rem)] font-normal tracking-normal text-ink-secondary">
                  software · cybersecurity · secure systems
                </span>
              </h1>
              <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-ink-secondary">
                {DEMO_IDENTITY.statement}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#inspector"
                  className="type-meta border border-signal bg-signal-soft px-4 py-2 text-signal transition-colors hover:bg-signal hover:text-canvas"
                >
                  Inspect Architecture
                </a>
                <Link
                  href="/resume"
                  className="type-meta border border-hairline-strong px-4 py-2 text-ink hover:border-ink"
                >
                  View Résumé
                </Link>
              </div>
            </div>

            {/* Quiet structural specification metadata quadrant */}
            <aside className="flex flex-col justify-between bg-raised/50 px-5 py-8 sm:px-8 lg:col-span-4 lg:py-12">
              <dl className="divide-y divide-hairline border-y border-hairline">
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="type-meta text-ink-muted">Status</dt>
                  <dd className="col-span-2 text-xs text-ink">
                    {DEMO_IDENTITY.availability}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="type-meta text-ink-muted">Track</dt>
                  <dd className="col-span-2 text-xs text-ink-secondary">
                    {DEMO_IDENTITY.role}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="type-meta text-ink-muted">Location</dt>
                  <dd className="col-span-2 text-xs text-ink-secondary">
                    {DEMO_IDENTITY.location}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-3">
                  <dt className="type-meta text-ink-muted">Dataset</dt>
                  <dd className="col-span-2 font-mono text-xs text-warn">
                    [DEMO PLACEHOLDERS]
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-xs leading-relaxed text-ink-muted">
                Updated {DEMO_NOW.updated} — {DEMO_NOW.items[0]}
              </p>
            </aside>
          </div>
        </section>

        {/* Signature interaction: Interactive System Architecture Inspector */}
        <section id="inspector" className="border-b border-hairline">
          <div className="mx-auto max-w-[96rem] px-5 py-12 sm:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h2 className="type-meta text-signal">
                  01 · Interactive Architecture Inspector
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Select a node in the flow below to inspect its boundary responsibility.
                </p>
              </div>
              <span className="type-meta border border-hairline px-2.5 py-1 text-ink-muted">
                Active: {activeProject.code}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 border border-hairline bg-canvas lg:grid-cols-12">
              {/* Interactive node pipeline */}
              <div className="border-b border-hairline p-5 sm:p-8 lg:col-span-8 lg:border-b-0 lg:border-r">
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-sans text-lg font-medium text-ink">
                    {activeProject.title}
                  </h3>
                  <span className="type-meta text-ink-muted">
                    {activeProject.stack.join(" · ")}
                  </span>
                </div>

                {/* Accessible button-based flow diagram */}
                <div
                  role="group"
                  aria-label={`Architecture stages for ${activeProject.title}`}
                  className="grid grid-cols-1 gap-3 sm:grid-cols-4 sm:items-stretch"
                >
                  {activeProject.architectureNodes.map((node, index) => {
                    const selected = node.id === activeNode.id;
                    return (
                      <div key={node.id} className="relative flex flex-col">
                        <button
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          aria-pressed={selected}
                          className={`flex h-full flex-col justify-between border p-4 text-left transition-colors ${
                            selected
                              ? "border-signal bg-signal-soft"
                              : "border-hairline bg-raised/40 hover:border-hairline-strong"
                          }`}
                        >
                          <span className="type-meta text-ink-muted">
                            0{index + 1} · {node.id}
                          </span>
                          <span className="mt-5 font-mono text-sm font-medium text-ink">
                            {node.label}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Minimal decorative flow connector line */}
                <svg
                  viewBox="0 0 800 18"
                  className="mt-4 hidden w-full text-hairline-strong sm:block"
                  aria-hidden="true"
                >
                  <line x1="60" y1="9" x2="740" y2="9" stroke="currentColor" strokeWidth="1" />
                  {[60, 286, 513, 740].map((cx, i) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy="9"
                      r="3.5"
                      fill={
                        activeProject.architectureNodes[i]?.id === activeNode.id
                          ? "var(--accent-signal)"
                          : "var(--surface-canvas)"
                      }
                      stroke="var(--accent-signal)"
                      strokeWidth="1.2"
                    />
                  ))}
                </svg>
              </div>

              {/* Right inspection sheet */}
              <div className="flex flex-col justify-between bg-raised/50 p-5 sm:p-8 lg:col-span-4">
                <div>
                  <span className="type-meta text-signal">Selected Boundary</span>
                  <h4 className="mt-2 font-mono text-lg text-ink">
                    {activeNode.label}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {activeNode.detail}
                  </p>
                </div>

                <p className="mt-6 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
                  {activeProject.annotation}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Specification Ledger */}
        <section id="ledger" className="border-b border-hairline">
          <div className="mx-auto max-w-[96rem] px-5 py-12 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="type-meta text-signal">02 · Project Specification Ledger</h2>
              <div
                role="tablist"
                aria-label="Filter projects by domain"
                className="flex flex-wrap gap-1.5"
              >
                {DOMAINS.map((domain) => {
                  const active = selectedDomain === domain;
                  return (
                    <button
                      key={domain}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedDomain(domain)}
                      className={`type-meta border px-2.5 py-1 transition-colors ${
                        active
                          ? "border-signal bg-signal-soft text-signal"
                          : "border-hairline text-ink-secondary hover:border-hairline-strong hover:text-ink"
                      }`}
                    >
                      {domain}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop / tablet table view */}
            <div className="mt-6 hidden overflow-x-auto border border-hairline md:block">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-hairline bg-raised/70">
                    <th className="type-meta px-4 py-3 text-ink-muted">ID</th>
                    <th className="type-meta px-4 py-3 text-ink-muted">Entry</th>
                    <th className="type-meta px-4 py-3 text-ink-muted">Domain</th>
                    <th className="type-meta px-4 py-3 text-ink-muted">Stack</th>
                    <th className="type-meta px-4 py-3 text-ink-muted">Status</th>
                    <th className="type-meta px-4 py-3 text-right text-ink-muted">Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {visibleProjects.map((project) => {
                    const isSelected = project.id === activeProject.id;
                    return (
                      <tr
                        key={project.id}
                        className={`transition-colors ${
                          isSelected ? "bg-signal-soft/50" : "hover:bg-raised/40"
                        }`}
                      >
                        <td className="px-4 py-4 font-mono text-xs text-signal">
                          {project.code}
                        </td>
                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() => selectProject(project)}
                            className="text-left font-medium text-ink hover:text-signal"
                          >
                            {project.title}
                          </button>
                          <p className="mt-1 max-w-[46ch] text-xs text-ink-secondary">
                            {project.thesis}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-xs text-ink-secondary">
                          {project.domains.join(" / ")}
                        </td>
                        <td className="px-4 py-4 font-mono text-xs text-ink-muted">
                          {project.stack.join(", ")}
                        </td>
                        <td className="px-4 py-4">
                          <span className="type-meta border border-hairline px-2 py-0.5 text-ink-secondary">
                            {project.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right font-mono text-xs text-ink-muted">
                          {project.year}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked hairline ledger */}
            <div className="mt-6 divide-y divide-hairline border border-hairline md:hidden">
              {visibleProjects.map((project) => {
                const isSelected = project.id === activeProject.id;
                return (
                  <div
                    key={project.id}
                    className={`p-4 ${isSelected ? "bg-signal-soft/40" : "bg-canvas"}`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-signal">
                        {project.code}
                      </span>
                      <span className="type-meta text-ink-muted">
                        {project.year} · {project.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectProject(project)}
                      className="mt-2 block text-left font-medium text-ink hover:text-signal"
                    >
                      {project.title}
                    </button>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {project.thesis}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-ink-muted">
                      {project.domains.join(" / ")} · {project.stack.join(", ")}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Focus domain matrix */}
        <section id="domains" className="mx-auto w-full max-w-[96rem] px-5 py-12 sm:px-8">
          <h2 className="type-meta text-signal">03 · Core Engineering Domains</h2>
          <div className="mt-6 grid grid-cols-1 border-l border-t border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_FOCUS_AREAS.map((area) => (
              <div
                key={area.index}
                className="border-b border-r border-hairline p-6"
              >
                <span className="type-meta text-ink-muted">{area.index}</span>
                <h3 className="mt-3 font-sans text-base font-medium text-ink">
                  {area.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {area.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal structural footer */}
        <footer className="mt-auto border-t border-hairline bg-raised/40">
          <div className="mx-auto flex max-w-[96rem] flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="type-meta text-ink-muted">
              {DEMO_IDENTITY.email} · {DEMO_IDENTITY.github}
            </span>
            <div className="flex gap-5">
              <Link href="/now" className="type-meta text-ink-secondary hover:text-ink">
                Now
              </Link>
              <Link href="/resume" className="type-meta text-ink-secondary hover:text-ink">
                Résumé
              </Link>
              <Link href="/contact" className="type-meta text-ink-secondary hover:text-ink">
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

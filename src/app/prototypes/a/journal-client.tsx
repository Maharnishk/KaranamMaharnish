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

const NAV_ITEMS = [
  { href: "#index", num: "01", label: "Selected Work" },
  { href: "#focus", num: "02", label: "Focus Areas" },
  { href: "#now", num: "03", label: "About / Now" },
  { href: "#contact", num: "04", label: "Contact" },
] as const;

function MiniSchematic({ project }: { project: DemoProject }) {
  return (
    <svg
      viewBox="0 0 260 64"
      className="mt-3 w-full text-ink-muted"
      role="img"
      aria-label={`Simplified architecture flow for ${project.title}`}
    >
      <line
        x1="16"
        y1="32"
        x2="244"
        y2="32"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      {project.architectureNodes.map((node, i) => {
        const x = 16 + i * 76;
        return (
          <g key={node.id}>
            <rect
              x={x - 10}
              y="22"
              width="20"
              height="20"
              fill="var(--surface-canvas)"
              stroke={i === 1 || i === 2 ? "var(--accent-signal)" : "currentColor"}
              strokeWidth="1"
            />
            <text
              x={x}
              y="56"
              textAnchor="middle"
              fill="currentColor"
              fontSize="7"
              fontFamily="var(--font-ibm-plex-mono), monospace"
            >
              {node.id.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function JournalPrototype() {
  const [activeId, setActiveId] = useState<string>(DEMO_PROJECTS[0]?.id ?? "p1");
  const activeProject =
    DEMO_PROJECTS.find((p) => p.id === activeId) ?? DEMO_PROJECTS[0]!;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Mobile / tablet compact top navigation */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-canvas px-5 py-3 lg:hidden">
        <a href="#top" className="font-display text-xl tracking-tight text-ink">
          {DEMO_IDENTITY.name}
        </a>
        <div className="flex items-center gap-3">
          <a href="#index" className="type-meta text-ink-secondary hover:text-ink">
            Work
          </a>
          <a href="#contact" className="type-meta text-ink-secondary hover:text-ink">
            Contact
          </a>
          <ThemeToggle />
        </div>
      </header>

      <div
        id="top"
        className="mx-auto grid max-w-[92rem] grid-cols-1 lg:grid-cols-[minmax(270px,29%)_1fr]"
      >
        {/* Sticky left editorial rail (Desktop) */}
        <aside className="hidden border-r border-hairline lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:px-8 lg:py-10">
          <div>
            <div className="flex items-center justify-between">
              <p className="type-meta text-signal">Proto A · Monograph</p>
              <span className="type-meta text-ink-muted">Ed. 01</span>
            </div>

            <div className="mt-6 border-t border-hairline pt-5">
              <p className="text-xs leading-relaxed text-ink-secondary">
                {DEMO_IDENTITY.role}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {DEMO_IDENTITY.location}
              </p>
            </div>

            <nav aria-label="Prototype A sections" className="mt-8 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group flex items-baseline gap-3 text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  <span className="type-meta text-ink-muted group-hover:text-signal">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
              <Link
                href="/resume"
                className="group flex items-baseline gap-3 pt-2 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span className="type-meta text-ink-muted group-hover:text-signal">
                  05
                </span>
                <span>Résumé ↗</span>
              </Link>
            </nav>
          </div>

          {/* Signature interaction: Synchronized margin note */}
          <div className="border-t border-hairline pt-5">
            <div className="flex items-baseline justify-between">
              <span className="type-meta text-signal">Margin Note</span>
              <span className="type-meta text-ink-muted">{activeProject.code}</span>
            </div>
            <p className="mt-2 font-display text-lg leading-snug text-ink">
              {activeProject.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {activeProject.annotation}
            </p>
            <MiniSchematic project={activeProject} />

            <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
              <ThemeToggle />
              <span className="type-meta text-ink-muted">[DEMO DATA]</span>
            </div>
          </div>
        </aside>

        {/* Main editorial reading & architectural canvas */}
        <div className="px-5 py-10 sm:px-10 lg:px-16 lg:py-14">
          {/* Masthead */}
          <section className="proto-enter border-b border-hairline pb-14 lg:pb-20">
            <p className="type-meta text-ink-muted">
              The Annotated Specification · Direction A
            </p>
            <h1 className="mt-5 font-display text-[clamp(3.6rem,8.5vw,7.4rem)] leading-[0.9] tracking-[-0.025em] text-ink">
              Maharnish
              <span className="block italic text-ink-secondary">
                engineering notes.
              </span>
            </h1>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <p className="text-lg leading-relaxed text-ink-secondary md:col-span-8">
                {DEMO_IDENTITY.statement}
              </p>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <a
                  href="#index"
                  className="type-meta border border-ink bg-ink px-4 py-2.5 text-canvas transition-colors hover:bg-transparent hover:text-ink"
                >
                  Read Index
                </a>
                <Link
                  href="/resume"
                  className="type-meta border border-hairline-strong px-4 py-2.5 text-ink transition-colors hover:border-signal hover:text-signal"
                >
                  Résumé
                </Link>
              </div>
            </div>
          </section>

          {/* Editorial project index with synchronized margin annotations */}
          <section id="index" className="py-14 lg:py-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-4">
              <h2 className="type-meta text-signal">01 · Selected Work Index</h2>
              <p className="text-xs text-ink-muted">
                Select or hover an entry to inspect its margin note
              </p>
            </div>

            <div className="divide-y divide-hairline border-b border-hairline">
              {DEMO_PROJECTS.map((project, idx) => {
                const isActive = project.id === activeProject.id;
                return (
                  <article
                    key={project.id}
                    className={`transition-colors duration-200 ${
                      isActive ? "bg-raised/70" : "hover:bg-raised/35"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(project.id)}
                      onMouseEnter={() => setActiveId(project.id)}
                      onFocus={() => setActiveId(project.id)}
                      aria-expanded={isActive}
                      className="grid w-full grid-cols-1 gap-3 px-2 py-7 text-left sm:grid-cols-12 sm:items-baseline sm:px-4"
                    >
                      <span className="type-meta text-ink-muted sm:col-span-2">
                        {project.code}
                      </span>
                      <div className="sm:col-span-7">
                        <h3 className="font-display text-3xl leading-tight text-ink sm:text-4xl">
                          {project.title}
                          <sup className="ml-2 font-mono text-[0.65rem] text-signal">
                            [{idx + 1}]
                          </sup>
                        </h3>
                        <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink-secondary">
                          {project.thesis}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:flex-col sm:items-end">
                        <span className="type-meta text-ink-muted">
                          {project.domain}
                        </span>
                        <span className="type-meta text-ink-secondary">
                          {project.year} · {project.status}
                        </span>
                      </div>
                    </button>

                    {/* Mobile / tablet inline footnote disclosure */}
                    {isActive && (
                      <div className="border-t border-hairline/70 px-3 pb-6 pt-4 sm:px-4 lg:hidden">
                        <p className="text-xs leading-relaxed text-ink-secondary">
                          {project.annotation}
                        </p>
                        <MiniSchematic project={project} />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Focus areas — clean Swiss two-column discipline */}
          <section id="focus" className="border-b border-hairline pb-14 lg:pb-20">
            <h2 className="type-meta text-signal">02 · Areas of Focus</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
              {DEMO_FOCUS_AREAS.map((area) => (
                <div key={area.index} className="border-t border-hairline pt-4">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-2xl text-ink">{area.name}</h3>
                    <span className="type-meta text-ink-muted">{area.index}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {area.note}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* About / Now editorial band */}
          <section id="now" className="py-14 lg:py-20">
            <div className="grid grid-cols-1 gap-10 border border-hairline bg-raised p-6 sm:p-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <h2 className="type-meta text-signal">03 · About / Now</h2>
                <p className="mt-3 font-display text-3xl italic leading-tight text-ink">
                  Currently studying &amp; building
                </p>
                <p className="mt-3 type-meta text-ink-muted">
                  Updated {DEMO_NOW.updated}
                </p>
              </div>
              <ul className="space-y-4 md:col-span-8 md:border-l md:border-hairline md:pl-8">
                {DEMO_NOW.items.map((item, i) => (
                  <li key={item} className="flex gap-4 text-sm text-ink-secondary">
                    <span className="type-meta text-ink-muted">0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Contact colophon */}
          <footer
            id="contact"
            className="flex flex-col gap-6 border-t border-hairline pt-10 pb-16 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h2 className="type-meta text-signal">04 · Contact Colophon</h2>
              <p className="mt-3 font-display text-3xl text-ink">
                {DEMO_IDENTITY.availability}
              </p>
              <p className="mt-2 text-sm text-ink-secondary">{DEMO_IDENTITY.email}</p>
            </div>
            <div className="flex flex-wrap gap-5">
              <Link href="/contact" className="type-meta text-ink underline underline-offset-4 hover:text-signal">
                Contact Route
              </Link>
              <Link href="/resume" className="type-meta text-ink-secondary hover:text-ink">
                Résumé
              </Link>
              <span className="type-meta text-ink-muted">{DEMO_IDENTITY.github}</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

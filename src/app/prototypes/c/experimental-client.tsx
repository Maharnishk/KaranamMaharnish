"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DEMO_FOCUS_AREAS,
  DEMO_IDENTITY,
  DEMO_NOW,
  DEMO_PROJECTS,
} from "../demo-data";

export function ExperimentalPrototype() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(
    DEMO_PROJECTS[0]?.id ?? null
  );
  const [stepIndex, setStepIndex] = useState<number>(0);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function toggleRow(id: string) {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setExpandedId(id);
    setStepIndex(0);
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Minimal corner-anchor top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-hairline/70 bg-canvas/95 px-5 py-4 backdrop-blur-[2px] sm:px-10">
        <a href="#top" className="type-meta text-ink">
          M / <span className="text-signal">Proto-C</span>
        </a>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="proto-c-menu"
            className="type-meta border border-ink px-3 py-1.5 text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            {menuOpen ? "Close [Esc]" : "Index"}
          </button>
        </div>
      </header>

      {/* Full-viewport typographic overlay navigation */}
      {menuOpen && (
        <div
          id="proto-c-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen index navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 py-8 text-canvas sm:px-12 sm:py-12"
        >
          <div className="flex items-center justify-between">
            <span className="type-meta text-canvas/70">Navigation Index</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="type-meta border border-canvas/40 px-3 py-1.5 text-canvas hover:border-canvas"
            >
              Close [Esc]
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { href: "#work", label: "Selected Work", num: "01" },
              { href: "#focus", label: "Disciplines", num: "02" },
              { href: "#now", label: "Now & Direction", num: "03" },
              { href: "/resume", label: "Résumé", num: "04", route: true },
              { href: "/contact", label: "Contact", num: "05", route: true },
            ].map((item) =>
              item.route ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-5 border-b border-canvas/20 py-3 font-display text-[clamp(2.4rem,6vw,5rem)] leading-none text-canvas transition-opacity hover:opacity-75"
                >
                  <span className="type-meta text-canvas/60">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-5 border-b border-canvas/20 py-3 font-display text-[clamp(2.4rem,6vw,5rem)] leading-none text-canvas transition-opacity hover:opacity-75"
                >
                  <span className="type-meta text-canvas/60">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              )
            )}
          </nav>

          <p className="type-meta text-canvas/60">{DEMO_IDENTITY.email}</p>
        </div>
      )}

      {/* Monumental experimental hero */}
      <section
        id="top"
        className="mx-auto flex min-h-[78vh] max-w-[96rem] flex-col justify-between px-5 py-10 sm:px-10 sm:py-14"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="type-meta text-ink-muted">[00.00] — Specification Draft</span>
          <span className="type-meta text-signal">{DEMO_IDENTITY.availability}</span>
        </div>

        <div className="my-12 proto-enter">
          <h1 className="font-display text-[clamp(3.8rem,13vw,11.5rem)] leading-[0.84] tracking-[-0.03em] text-ink">
            Maharnish
          </h1>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <p className="font-display text-[clamp(1.75rem,3.6vw,3.4rem)] italic leading-[1.05] text-ink-secondary md:col-span-7">
              software built to withstand scrutiny.
            </p>
            <div className="md:col-span-5">
              <p className="text-sm leading-relaxed text-ink-secondary">
                {DEMO_IDENTITY.statement}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="type-meta border border-signal bg-signal px-4 py-2 text-canvas transition-colors hover:bg-transparent hover:text-signal"
                >
                  Explore Index
                </a>
                <Link
                  href="/resume"
                  className="type-meta border border-hairline-strong px-4 py-2 text-ink hover:border-ink"
                >
                  Résumé
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="proto-line flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
          <span className="type-meta text-ink-muted">{DEMO_IDENTITY.role}</span>
          <span className="type-meta text-ink-muted">[DEMO PLACEHOLDER DATA]</span>
        </div>
      </section>

      {/* Signature interaction: Kinetic Expandable Index with Live Architecture Stepper */}
      <section id="work" className="border-t border-hairline">
        <div className="mx-auto max-w-[96rem] px-5 py-16 sm:px-10 sm:py-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8">
            <h2 className="type-meta text-signal">[01.WORK] — Interactive Index</h2>
            <p className="text-xs text-ink-muted">
              Click any row to expand its architecture walkthrough
            </p>
          </div>

          <div className="border-t border-hairline">
            {DEMO_PROJECTS.map((project, idx) => {
              const isExpanded = expandedId === project.id;
              const currentNode =
                project.architectureNodes[stepIndex] ?? project.architectureNodes[0]!;
              return (
                <article
                  key={project.id}
                  data-expanded={isExpanded}
                  className={`proto-kinetic-row border-b border-hairline ${
                    isExpanded ? "bg-raised/60" : "hover:bg-raised/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRow(project.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full flex-col gap-3 py-7 text-left md:flex-row md:items-baseline md:justify-between md:py-9"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8">
                      <span className="type-meta text-ink-muted">0{idx + 1}</span>
                      <span className="font-display text-[clamp(2rem,4.6vw,4rem)] leading-[0.95] tracking-[-0.02em] text-ink">
                        {project.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-5 md:pr-4">
                      <span className="type-meta text-ink-secondary">
                        {project.domain}
                      </span>
                      <span className="type-meta text-signal">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="grid grid-cols-1 gap-8 pb-10 pt-2 md:grid-cols-12 md:pl-14 md:pr-4">
                      <div className="md:col-span-5">
                        <p className="text-sm leading-relaxed text-ink-secondary">
                          {project.thesis}
                        </p>
                        <p className="mt-4 type-meta text-ink-muted">
                          {project.code} · {project.year} · {project.stack.join(" / ")}
                        </p>
                        <p className="mt-3 text-xs italic text-ink-muted">
                          {project.annotation}
                        </p>
                      </div>

                      {/* Interactive 4-step architecture walkthrough */}
                      <div className="border border-hairline bg-canvas p-5 md:col-span-7">
                        <div className="flex items-center justify-between">
                          <span className="type-meta text-signal">
                            Flow Walkthrough
                          </span>
                          <span className="type-meta text-ink-muted">
                            Step 0{stepIndex + 1} / 0{project.architectureNodes.length}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.architectureNodes.map((node, sIdx) => (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => setStepIndex(sIdx)}
                              aria-pressed={stepIndex === sIdx}
                              className={`type-meta border px-2.5 py-1 transition-colors ${
                                stepIndex === sIdx
                                  ? "border-signal bg-signal text-canvas"
                                  : "border-hairline text-ink-secondary hover:border-ink"
                              }`}
                            >
                              {sIdx + 1}. {node.label}
                            </button>
                          ))}
                        </div>

                        <div className="mt-4 h-[2px] w-full bg-hairline">
                          <div
                            className="h-full bg-signal transition-all duration-300"
                            style={{
                              width: `${
                                ((stepIndex + 1) / project.architectureNodes.length) *
                                100
                              }%`,
                            }}
                          />
                        </div>

                        <p className="mt-4 text-sm text-ink">
                          <span className="font-mono text-xs text-signal">
                            [{currentNode.label}]
                          </span>{" "}
                          {currentNode.detail}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* High-contrast polarity inversion band */}
      <section id="focus" className="bg-ink text-canvas">
        <div className="mx-auto max-w-[96rem] px-5 py-16 sm:px-10 sm:py-24">
          <p className="type-meta text-canvas/65">[02.DISCIPLINES] — Core Axes</p>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_FOCUS_AREAS.map((area) => (
              <div key={area.index} className="border-t border-canvas/25 pt-5">
                <span className="type-meta text-canvas/60">{area.index}</span>
                <h3 className="mt-3 font-display text-3xl leading-tight text-canvas">
                  {area.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-canvas/75">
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
        className="mx-auto grid max-w-[96rem] grid-cols-1 gap-12 px-5 py-16 sm:px-10 sm:py-24 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <p className="type-meta text-signal">[03.NOW]</p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] text-ink">
            In active <span className="italic">study.</span>
          </h2>
          <p className="mt-3 type-meta text-ink-muted">Updated {DEMO_NOW.updated}</p>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {DEMO_NOW.items.map((item) => (
              <li key={item} className="py-5 text-base text-ink-secondary">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="type-meta text-ink-muted">Direct Contact</p>
              <p className="mt-1 text-base text-ink">{DEMO_IDENTITY.email}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="type-meta border border-ink px-4 py-2 text-ink hover:bg-ink hover:text-canvas"
              >
                Contact
              </Link>
              <Link
                href="/resume"
                className="type-meta border border-hairline-strong px-4 py-2 text-ink-secondary hover:border-signal hover:text-signal"
              >
                Résumé
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

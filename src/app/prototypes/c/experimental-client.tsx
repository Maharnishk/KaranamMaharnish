"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DEMO_FOCUS_AREAS,
  DEMO_IDENTITY,
  DEMO_NOW,
  DEMO_PROJECTS,
  type DemoProject,
} from "../demo-data";

function ArchitectureDiagram({
  project,
  activeStep,
  onSelectStep,
}: {
  project: DemoProject;
  activeStep: number;
  onSelectStep: (idx: number) => void;
}) {
  const nodes = project.architectureNodes;
  const current = nodes[activeStep] ?? nodes[0]!;
  const positions = [92, 268, 468, 644];

  return (
    <div className="border border-hairline bg-canvas">
      {/* Diagram header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5 sm:px-5">
        <span className="type-meta text-signal">
          Fig. {project.code} · System &amp; Trust Flow
        </span>
        <span className="type-meta text-ink-muted">
          Stage 0{activeStep + 1} / 0{nodes.length}
        </span>
      </div>

      {/* Genuine interactive SVG architecture schematic */}
      <div className="px-3 pt-5 pb-3 sm:px-5">
        <svg
          viewBox="0 0 736 164"
          className="h-auto w-full"
          role="img"
          aria-label={`Interactive architecture flow for ${project.title}: ${nodes
            .map((n) => n.label)
            .join(" to ")}`}
        >
          <defs>
            <marker
              id={`arrow-${project.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1 L 10 5 L 0 9 z"
                fill="var(--border-strong)"
              />
            </marker>
            <marker
              id={`arrow-active-${project.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-signal)" />
            </marker>
          </defs>

          {/* Dashed trust boundary between stage 2 and stage 3 */}
          <line
            x1="368"
            y1="14"
            x2="368"
            y2="146"
            stroke="var(--accent-signal)"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <text
            x="360"
            y="24"
            textAnchor="end"
            fill="var(--ink-muted)"
            fontSize="9"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            UNTRUSTED
          </text>
          <text
            x="376"
            y="24"
            textAnchor="start"
            fill="var(--accent-signal)"
            fontSize="9"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            VERIFIED BOUNDARY
          </text>

          {/* Directional flow connectors */}
          {nodes.slice(0, -1).map((node, idx) => {
            const x1 = (positions[idx] ?? 0) + 64;
            const x2 = (positions[idx + 1] ?? 0) - 66;
            const highlighted = idx < activeStep;
            return (
              <line
                key={node.id}
                x1={x1}
                y1="86"
                x2={x2}
                y2="86"
                stroke={
                  highlighted ? "var(--accent-signal)" : "var(--border-strong)"
                }
                strokeWidth={highlighted ? "1.6" : "1"}
                markerEnd={
                  highlighted
                    ? `url(#arrow-active-${project.id})`
                    : `url(#arrow-${project.id})`
                }
              />
            );
          })}

          {/* Architectural node boxes */}
          {nodes.map((node, idx) => {
            const cx = positions[idx] ?? 0;
            const selected = idx === activeStep;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect stage 0${idx + 1}: ${node.label}`}
                aria-pressed={selected}
                onClick={() => onSelectStep(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectStep(idx);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={cx - 64}
                  y="54"
                  width="128"
                  height="64"
                  fill={
                    selected
                      ? "var(--accent-signal-soft)"
                      : "var(--surface-raised)"
                  }
                  stroke={
                    selected ? "var(--accent-signal)" : "var(--border-strong)"
                  }
                  strokeWidth={selected ? "1.8" : "1"}
                />
                <text
                  x={cx - 52}
                  y="73"
                  fill={
                    selected ? "var(--accent-signal)" : "var(--ink-muted)"
                  }
                  fontSize="9"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  letterSpacing="0.06em"
                >
                  0{idx + 1}
                </text>
                <text
                  x={cx}
                  y="94"
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="12"
                  fontWeight={selected ? "600" : "500"}
                  fontFamily="var(--font-ibm-plex-sans), sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={cx}
                  y="138"
                  textAnchor="middle"
                  fill={
                    selected ? "var(--accent-signal)" : "var(--ink-muted)"
                  }
                  fontSize="8.5"
                  fontFamily="var(--font-ibm-plex-mono), monospace"
                  letterSpacing="0.08em"
                >
                  {node.id.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Architectural stage stepper rail (hairline editorial controls) */}
      <div className="grid grid-cols-2 border-t border-hairline sm:grid-cols-4">
        {nodes.map((node, idx) => {
          const selected = idx === activeStep;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              aria-pressed={selected}
              className={`border-b border-r border-hairline px-3 py-2.5 text-left transition-colors sm:border-b-0 last:border-r-0 ${
                selected
                  ? "bg-raised text-ink"
                  : "text-ink-muted hover:bg-raised/50 hover:text-ink"
              }`}
            >
              <span
                className={`block font-mono text-[11px] ${
                  selected ? "text-signal" : "text-ink-muted"
                }`}
              >
                0{idx + 1} · {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected stage annotation readout */}
      <div className="flex flex-col gap-2 border-t border-hairline bg-raised/50 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-5">
        <p className="text-sm text-ink">
          <span className="mr-2 font-mono text-xs uppercase tracking-wider text-signal">
            [{current.label}]
          </span>
          {current.detail}
        </p>
        <span className="type-meta shrink-0 text-ink-muted">
          {activeStep < 2 ? "Pre-boundary" : "Post-boundary"}
        </span>
      </div>
    </div>
  );
}

export function ExperimentalPrototype() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(
    DEMO_PROJECTS[0]?.id ?? null
  );
  const [stepIndex, setStepIndex] = useState<number>(0);

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (menuOpen) {
      closeButtonRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuTriggerRef.current?.focus();
  }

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
      {/* Refined top bar: preserves experimental Index + direct recruiter links */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[96rem] items-center justify-between gap-4 px-5 py-3.5 sm:px-10">
          <a href="#top" className="type-meta text-ink">
            Maharnish <span className="text-ink-muted">/</span>{" "}
            <span className="text-signal">Spec-01</span>
          </a>

          <div className="flex items-center gap-3 sm:gap-5">
            <nav
              aria-label="Primary quick links"
              className="hidden items-center gap-5 md:flex"
            >
              <a
                href="#work"
                className="type-meta text-ink-secondary transition-colors hover:text-ink"
              >
                Work
              </a>
              <Link
                href="/resume"
                className="type-meta text-ink-secondary transition-colors hover:text-ink"
              >
                Résumé
              </Link>
              <Link
                href="/contact"
                className="type-meta text-ink-secondary transition-colors hover:text-ink"
              >
                Contact
              </Link>
            </nav>

            <ThemeToggle />

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="proto-c-menu"
              className="type-meta border border-ink px-3 py-1.5 text-ink transition-colors duration-150 hover:bg-ink hover:text-canvas"
            >
              {menuOpen ? "Close" : "Index"}
            </button>
          </div>
        </div>
      </header>

      {/* Full-viewport typographic Index overlay (theme-harmonized) */}
      {menuOpen && (
        <div
          id="proto-c-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen index navigation"
          className="proto-inverted fixed inset-0 z-50 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between">
            <span className="type-meta proto-inverted-muted">
              Navigation Index · Spec-01
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              className="type-meta proto-inverted-border border px-3 py-1.5 transition-opacity hover:opacity-75"
            >
              Close [Esc]
            </button>
          </div>

          <nav className="mx-auto flex w-full max-w-[96rem] flex-col">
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
                  onClick={closeMenu}
                  className="proto-inverted-border flex items-baseline gap-6 border-b py-3.5 font-display text-[clamp(2.3rem,5.8vw,4.75rem)] leading-[0.96] transition-opacity hover:opacity-70"
                >
                  <span className="type-meta proto-inverted-muted">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="proto-inverted-border flex items-baseline gap-6 border-b py-3.5 font-display text-[clamp(2.3rem,5.8vw,4.75rem)] leading-[0.96] transition-opacity hover:opacity-70"
                >
                  <span className="type-meta proto-inverted-muted">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              )
            )}
          </nav>

          <div className="mx-auto flex w-full max-w-[96rem] flex-wrap items-center justify-between gap-4">
            <span className="type-meta proto-inverted-muted">
              {DEMO_IDENTITY.email}
            </span>
            <span className="type-meta proto-inverted-muted">
              {DEMO_IDENTITY.role}
            </span>
          </div>
        </div>
      )}

      {/* Refined Editorial Neo-Brutalist Hero — tighter vertical balance */}
      <section id="top" className="mx-auto max-w-[96rem] px-5 pt-8 pb-12 sm:px-10 sm:pt-12 sm:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <span className="type-meta text-ink-muted">
            [00.00] — Digital Engineering Monograph
          </span>
          <span className="type-meta text-signal">
            {DEMO_IDENTITY.availability}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left monumental typographic lockup */}
          <div className="proto-enter lg:col-span-8">
            <h1 className="font-display text-[clamp(3.8rem,10.8vw,9.2rem)] leading-[0.86] tracking-[-0.03em] text-ink">
              Maharnish
            </h1>
            <p className="mt-3 font-display text-[clamp(1.7rem,3.4vw,3.1rem)] italic leading-[1.04] text-ink-secondary">
              software built to withstand scrutiny.
            </p>
          </div>

          {/* Right positioning + immediate recruiter actions */}
          <div className="proto-enter-delay flex flex-col justify-end border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-[15px] leading-relaxed text-ink-secondary">
              {DEMO_IDENTITY.statement}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#work"
                className="type-meta border border-signal bg-signal px-4 py-2.5 text-canvas transition-colors hover:bg-transparent hover:text-signal"
              >
                Selected Work
              </a>
              <Link
                href="/resume"
                className="type-meta border border-ink px-4 py-2.5 text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                Résumé
              </Link>
              <Link
                href="/contact"
                className="type-meta border border-hairline-strong px-4 py-2.5 text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        {/* Full-width baseline metadata rule (aligned cleanly with index below) */}
        <div className="proto-line mt-10 grid grid-cols-1 gap-2 border-t border-hairline pt-4 sm:grid-cols-3 sm:items-center">
          <span className="type-meta text-ink-muted">{DEMO_IDENTITY.role}</span>
          <span className="type-meta text-ink-muted sm:text-center">
            {DEMO_IDENTITY.location}
          </span>
          <span className="type-meta text-ink-muted sm:text-right">
            [DEMO PLACEHOLDER DATA]
          </span>
        </div>
      </section>

      {/* Expandable Editorial Project Index + Interactive SVG Architecture Diagram */}
      <section id="work" className="border-t border-hairline">
        <div className="mx-auto max-w-[96rem] px-5 py-12 sm:px-10 sm:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
            <h2 className="type-meta text-signal">
              [01.WORK] — Selected Engineering Index
            </h2>
            <p className="text-xs text-ink-muted">
              Select any title to inspect its architecture &amp; trust boundary
            </p>
          </div>

          <div className="border-t border-hairline">
            {DEMO_PROJECTS.map((project, idx) => {
              const isExpanded = expandedId === project.id;
              return (
                <article
                  key={project.id}
                  data-expanded={isExpanded}
                  className={`proto-kinetic-row border-b border-hairline ${
                    isExpanded ? "bg-raised/45" : "hover:bg-raised/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRow(project.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full flex-col gap-2 py-6 text-left md:flex-row md:items-baseline md:justify-between md:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span className="type-meta text-ink-muted">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-[clamp(2rem,4.4vw,3.75rem)] leading-[0.95] tracking-[-0.02em] text-ink">
                        {project.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-5 md:pr-2">
                      <span className="type-meta text-ink-secondary">
                        {project.domain}
                      </span>
                      <span className="type-meta text-ink-muted">
                        {project.year}
                      </span>
                      <span
                        aria-hidden="true"
                        className="type-meta w-4 text-right text-signal"
                      >
                        {isExpanded ? "−" : "+"}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="proto-expand grid grid-cols-1 gap-8 pb-9 pt-2 lg:grid-cols-12 lg:pl-12">
                      {/* Left engineering narrative & metadata */}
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

                        <div className="mt-6 flex flex-wrap gap-3 border-t border-hairline pt-4">
                          <Link
                            href="/work/placeholder-spec"
                            className="type-meta text-ink underline underline-offset-4 hover:text-signal"
                          >
                            Case Study Template ↗
                          </Link>
                          <span className="type-meta text-ink-muted">
                            Repo [PLACEHOLDER]
                          </span>
                        </div>
                      </div>

                      {/* Right interactive SVG architecture diagram */}
                      <div className="lg:col-span-8">
                        <ArchitectureDiagram
                          project={project}
                          activeStep={stepIndex}
                          onSelectStep={setStepIndex}
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inverted Polarity Band — Core Disciplines */}
      <section id="focus" className="proto-inverted">
        <div className="mx-auto max-w-[96rem] px-5 py-16 sm:px-10 sm:py-20">
          <p className="type-meta proto-inverted-muted">
            [02.DISCIPLINES] — Engineering Axes
          </p>
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_FOCUS_AREAS.map((area) => (
              <div
                key={area.index}
                className="proto-inverted-border border-t pt-5"
              >
                <span className="type-meta proto-inverted-muted">
                  {area.index}
                </span>
                <h3 className="mt-3 font-display text-3xl leading-tight">
                  {area.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed proto-inverted-muted">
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
        className="mx-auto grid max-w-[96rem] grid-cols-1 gap-12 px-5 py-16 sm:px-10 sm:py-20 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <p className="type-meta text-signal">[03.NOW]</p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.95] text-ink">
            In active <span className="italic">study.</span>
          </h2>
          <p className="mt-3 type-meta text-ink-muted">
            Updated {DEMO_NOW.updated}
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {DEMO_NOW.items.map((item) => (
              <li key={item} className="py-5 text-base text-ink-secondary">
                {item}
              </li>
            ))}
          </ul>

          <footer className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="type-meta text-ink-muted">Direct Contact</p>
              <p className="mt-1 text-base text-ink">{DEMO_IDENTITY.email}</p>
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
          </footer>
        </div>
      </section>
    </div>
  );
}

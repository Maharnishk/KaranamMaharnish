"use client";

import { useState } from "react";
import type { ArchitectureDiagramData } from "@/lib/types";

interface ArchitectureDiagramProps {
  idPrefix: string;
  data: ArchitectureDiagramData;
}

const DESKTOP_POSITIONS = [92, 268, 468, 644] as const;

export function ArchitectureDiagram({
  idPrefix,
  data,
}: ArchitectureDiagramProps) {
  const [activeStep, setActiveStep] = useState(0);
  const nodes = data.nodes;
  const current = nodes[activeStep] ?? nodes[0];

  return (
    <div className="border border-hairline bg-canvas">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5 sm:px-5">
        <span className="type-meta text-signal">{data.figureLabel}</span>
        <span className="type-meta text-ink-muted">
          Stage 0{activeStep + 1} / 0{nodes.length}
        </span>
      </div>

      {/* Desktop / tablet horizontal SVG schematic (sm+) */}
      <div className="hidden px-4 pt-5 pb-3 sm:block sm:px-5">
        <svg
          viewBox="0 0 736 164"
          className="h-auto w-full"
          role="img"
          aria-label={`${data.figureLabel}: ${nodes
            .map((n) => n.label)
            .join(" to ")}`}
        >
          <defs>
            <marker
              id={`arrow-${idPrefix}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
            <marker
              id={`arrow-active-${idPrefix}`}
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

          {/* Dashed trust boundary divider */}
          <line
            x1="368"
            y1="14"
            x2="368"
            y2="146"
            stroke="var(--accent-signal)"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.75"
          />
          <text
            x="360"
            y="24"
            textAnchor="end"
            fill="var(--ink-muted)"
            fontSize="9.5"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            {data.leftZoneLabel}
          </text>
          <text
            x="376"
            y="24"
            textAnchor="start"
            fill="var(--accent-signal)"
            fontSize="9.5"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            letterSpacing="0.06em"
          >
            {data.rightZoneLabel}
          </text>

          {/* Directional flow connectors */}
          {nodes.slice(0, -1).map((node, idx) => {
            const x1 = (DESKTOP_POSITIONS[idx] ?? 0) + 64;
            const x2 = (DESKTOP_POSITIONS[idx + 1] ?? 0) - 66;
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
                    ? `url(#arrow-active-${idPrefix})`
                    : `url(#arrow-${idPrefix})`
                }
              />
            );
          })}

          {/* Interactive SVG node boxes */}
          {nodes.map((node, idx) => {
            const cx = DESKTOP_POSITIONS[idx] ?? 0;
            const selected = idx === activeStep;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect stage 0${idx + 1}: ${node.label}`}
                aria-pressed={selected}
                onClick={() => setActiveStep(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveStep(idx);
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
                  fill={selected ? "var(--accent-signal)" : "var(--ink-muted)"}
                  fontSize="9.5"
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
                  fill={selected ? "var(--accent-signal)" : "var(--ink-muted)"}
                  fontSize="9"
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

      {/* Mobile vertical flow diagram (<640px) — crisp, full-size legible typography */}
      <div className="p-4 sm:hidden">
        <p className="type-meta mb-2 text-ink-muted">{data.leftZoneLabel}</p>
        <div className="flex flex-col">
          {nodes.map((node, idx) => {
            const selected = idx === activeStep;
            const showBoundary = idx === 2;
            return (
              <div key={node.id}>
                {showBoundary && (
                  <div className="my-3 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 border-t border-dashed border-signal"
                    />
                    <span className="type-meta shrink-0 text-signal">
                      {data.rightZoneLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 border-t border-dashed border-signal"
                    />
                  </div>
                )}

                {idx > 0 && idx !== 2 && (
                  <div
                    aria-hidden="true"
                    className={`ml-4 h-3 w-px ${
                      idx <= activeStep ? "bg-signal" : "bg-hairline-strong"
                    }`}
                  />
                )}

                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={selected}
                  className={`flex w-full items-center justify-between border px-3.5 py-3 text-left transition-colors ${
                    selected
                      ? "border-signal bg-signal-soft"
                      : "border-hairline bg-raised/60"
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs ${
                        selected ? "text-signal" : "text-ink-muted"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-ink">
                      {node.label}
                    </span>
                  </span>
                  <span className="type-meta text-ink-muted">
                    {node.boundary === "pre" ? "Pre" : "Post"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop / tablet hairline stepper rail */}
      <div className="hidden grid-cols-4 border-t border-hairline sm:grid">
        {nodes.map((node, idx) => {
          const selected = idx === activeStep;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              aria-pressed={selected}
              className={`border-r border-hairline px-3 py-2.5 text-left transition-colors last:border-r-0 ${
                selected
                  ? "bg-raised text-ink"
                  : "text-ink-muted hover:bg-raised/50 hover:text-ink"
              }`}
            >
              <span
                className={`block font-mono text-[13px] ${
                  selected ? "text-signal" : "text-ink-muted"
                }`}
              >
                0{idx + 1} · {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active stage annotation readout */}
      <div
        aria-live="polite"
        className="flex flex-col gap-2 border-t border-hairline bg-raised/50 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-5"
      >
        <p className="text-sm leading-relaxed text-ink">
          <span className="mr-2 font-mono text-xs uppercase tracking-wider text-signal">
            [{current.label}]
          </span>
          {current.detail}
        </p>
        <span className="type-meta shrink-0 text-ink-muted">
          {current.boundary === "pre" ? "Pre-boundary" : "Post-boundary"}
        </span>
      </div>
    </div>
  );
}

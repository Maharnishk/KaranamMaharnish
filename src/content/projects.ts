import type { ProjectEntry } from "@/lib/types";

/**
 * Demonstration placeholder project records for Phase 3 architecture verification.
 * Replace with verified real projects, links, and metrics during Phase 4.
 */
export const PROJECTS: readonly ProjectEntry[] = [
  {
    slug: "boundary-verifier-template",
    code: "SPEC-01",
    title: "[DEMO] Boundary Verifier",
    domain: "Cybersecurity",
    domains: ["Cybersecurity", "Systems"],
    year: "2026",
    status: "Template",
    featured: true,
    thesis:
      "Placeholder case study illustrating how request schemas, trust boundaries, and policy rules are documented before runtime.",
    annotation:
      "fig. 01 — Demonstrates annotation styling for threat-surface notes and architectural trade-offs.",
    stack: ["TypeScript", "Policy Schema", "CLI"],
    diagram: {
      figureLabel: "Fig. SPEC-01 · System & Trust Flow",
      leftZoneLabel: "UNTRUSTED",
      rightZoneLabel: "VERIFIED BOUNDARY",
      nodes: [
        {
          id: "ingress",
          label: "Ingress",
          detail: "Untrusted input arrives at the boundary layer.",
          boundary: "pre",
        },
        {
          id: "parser",
          label: "Strict Parser",
          detail: "Rejects malformed payloads before domain logic runs.",
          boundary: "pre",
        },
        {
          id: "policy",
          label: "Policy Gate",
          detail: "Evaluates explicit allow-list constraints.",
          boundary: "post",
        },
        {
          id: "sink",
          label: "Verified Sink",
          detail: "Executes only typed, validated operations.",
          boundary: "post",
        },
      ],
    },
    sections: {
      overview:
        "[PLACEHOLDER: Concise 2–3 sentence summary of the real project, its audience, and its core engineering goal.]",
      problem:
        "[PLACEHOLDER: Specific technical or security problem the project addresses.]",
      motivation:
        "[PLACEHOLDER: Why you chose to build this project and what gap or curiosity drove it.]",
      architecture:
        "[PLACEHOLDER: High-level component boundaries, data flow, and runtime execution model.]",
      decisions:
        "[PLACEHOLDER: Key architectural or technology choices, plus the alternatives rejected and why.]",
      challenges:
        "[PLACEHOLDER: Concrete engineering obstacles encountered during implementation and how you resolved them.]",
      securityConsiderations:
        "[PLACEHOLDER: Threat surface, trust boundaries, validation strategy, and failure-mode handling.]",
      testingAndVerification:
        "[PLACEHOLDER: Unit, integration, fuzz, or manual verification steps actually performed.]",
      outcomes:
        "[PLACEHOLDER: Observable, factual outcomes only—never fabricated percentages or vanity metrics.]",
      lessonsLearned:
        "[PLACEHOLDER: What you would design differently with hindsight.]",
    },
  },
  {
    slug: "local-audit-ledger-template",
    code: "SPEC-02",
    title: "[DEMO] Local Audit Ledger",
    domain: "Systems",
    domains: ["Systems", "Software Engineering"],
    year: "2026",
    status: "Template",
    featured: true,
    thesis:
      "Placeholder case study demonstrating structured event logging, deterministic ordering, and minimal storage overhead.",
    annotation:
      "fig. 02 — Example footnote explaining append-only invariants and verification trade-offs.",
    stack: ["Rust", "SQLite", "Docs"],
    diagram: {
      figureLabel: "Fig. SPEC-02 · Integrity Pipeline",
      leftZoneLabel: "INGESTION",
      rightZoneLabel: "VERIFIED LOG",
      nodes: [
        {
          id: "producer",
          label: "Event Source",
          detail: "Emits structured, timestamped records.",
          boundary: "pre",
        },
        {
          id: "hasher",
          label: "Chain Link",
          detail: "Links each entry to the previous digest.",
          boundary: "pre",
        },
        {
          id: "store",
          label: "Append Log",
          detail: "Writes immutable local storage segment.",
          boundary: "post",
        },
        {
          id: "verify",
          label: "Verifier",
          detail: "Audits sequence integrity offline.",
          boundary: "post",
        },
      ],
    },
    sections: {
      overview:
        "[PLACEHOLDER: Concise summary of the project once provided in Phase 4.]",
      problem: "[PLACEHOLDER: Problem statement.]",
      motivation: "[PLACEHOLDER: Motivation and context.]",
      architecture: "[PLACEHOLDER: System design overview.]",
      decisions: "[PLACEHOLDER: Notable trade-offs and decisions.]",
      challenges: "[PLACEHOLDER: Hardest implementation challenge.]",
      securityConsiderations: "[PLACEHOLDER: Integrity and tampering analysis.]",
      testingAndVerification: "[PLACEHOLDER: How correctness was tested.]",
      outcomes: "[PLACEHOLDER: Verified factual outcomes.]",
      lessonsLearned: "[PLACEHOLDER: Reflections and next steps.]",
    },
  },
  {
    slug: "accessible-primitives-template",
    code: "SPEC-03",
    title: "[DEMO] Accessible Primitives",
    domain: "Software Engineering",
    domains: ["Software Engineering", "Open Source"],
    year: "2025",
    status: "Template",
    featured: true,
    thesis:
      "Placeholder case study exploring zero-dependency keyboard navigation patterns and semantic HTML building blocks.",
    annotation:
      "fig. 03 — Highlights focus-order discipline and reduced-motion behavior without heavy runtimes.",
    stack: ["React", "CSS", "ARIA"],
    sections: {
      overview:
        "[PLACEHOLDER: Concise summary of the project once provided in Phase 4.]",
      problem: "[PLACEHOLDER: Problem statement.]",
      motivation: "[PLACEHOLDER: Motivation and context.]",
      architecture: "[PLACEHOLDER: Component and state architecture.]",
      decisions: "[PLACEHOLDER: Notable trade-offs and decisions.]",
      challenges: "[PLACEHOLDER: Implementation challenges.]",
      securityConsiderations:
        "[PLACEHOLDER: Safe rendering and dependency-minimization considerations.]",
      testingAndVerification:
        "[PLACEHOLDER: Keyboard, screen-reader, and automated checks.]",
      outcomes: "[PLACEHOLDER: Verified factual outcomes.]",
      lessonsLearned: "[PLACEHOLDER: Reflections and takeaways.]",
    },
  },
  {
    slug: "research-notebook-template",
    code: "SPEC-04",
    title: "[DEMO] Research Notebook Index",
    domain: "Open Source",
    domains: ["Open Source", "Cybersecurity"],
    year: "2025",
    status: "Template",
    featured: true,
    thesis:
      "Placeholder case study showing how version-controlled technical notes stay structured without a database.",
    annotation:
      "fig. 04 — Explores static indexing and long-term archival readability.",
    stack: ["Markdown", "Static Gen", "Git"],
    sections: {
      overview:
        "[PLACEHOLDER: Concise summary of the project once provided in Phase 4.]",
      problem: "[PLACEHOLDER: Problem statement.]",
      motivation: "[PLACEHOLDER: Motivation and context.]",
      architecture: "[PLACEHOLDER: Content pipeline overview.]",
      decisions: "[PLACEHOLDER: Notable trade-offs and decisions.]",
      challenges: "[PLACEHOLDER: Implementation challenges.]",
      securityConsiderations: "[PLACEHOLDER: Build-time validation notes.]",
      testingAndVerification: "[PLACEHOLDER: Schema and link checks.]",
      outcomes: "[PLACEHOLDER: Verified factual outcomes.]",
      lessonsLearned: "[PLACEHOLDER: Reflections and takeaways.]",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

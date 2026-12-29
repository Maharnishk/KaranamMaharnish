/**
 * Shared demonstration content for Phase 2 visual prototypes ONLY.
 * All entries are explicitly marked [DEMO] placeholder records so the three
 * prototypes can be compared fairly without fabricating personal facts.
 * Remove src/app/prototypes/ before production release.
 */

export interface DemoProject {
  id: string;
  code: string;
  title: string;
  domain: "Software Eng" | "Cybersecurity" | "Systems" | "Open Source";
  domains: string[];
  year: string;
  status: string;
  thesis: string;
  annotation: string;
  stack: string[];
  architectureNodes: { id: string; label: string; detail: string }[];
}

export const DEMO_IDENTITY = {
  name: "Maharnish",
  role: "B.Tech Cyber Security · [PLACEHOLDER: Year / University]",
  location: "[PLACEHOLDER: City, Country]",
  statement:
    "Engineering resilient software, studying threat boundaries, and building open-source systems designed to be inspected.",
  availability: "[PLACEHOLDER: Open to internships & research collaboration]",
  email: "[PLACEHOLDER: email@domain]",
  github: "[PLACEHOLDER: github.com/username]",
  linkedin: "[PLACEHOLDER: linkedin.com/in/username]",
} as const;

export const DEMO_FOCUS_AREAS = [
  {
    index: "01",
    name: "Software Engineering",
    note: "Full-stack architecture, strict typing, maintainable interfaces, and disciplined delivery.",
  },
  {
    index: "02",
    name: "Cybersecurity",
    note: "Threat modeling, input validation, web security fundamentals, and defensive design.",
  },
  {
    index: "03",
    name: "Secure Systems",
    note: "Understanding trust boundaries, failure modes, and predictable runtime behavior.",
  },
  {
    index: "04",
    name: "Open Source",
    note: "Clear technical writing, reproducible tooling, and public engineering collaboration.",
  },
] as const;

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "p1",
    code: "SPEC-01",
    title: "[DEMO] Boundary Verifier",
    domain: "Cybersecurity",
    domains: ["Cybersecurity", "Systems"],
    year: "2026",
    status: "Prototype",
    thesis:
      "Placeholder case study illustrating how request schemas, trust boundaries, and policy rules are mapped before runtime.",
    annotation:
      "fig. 01 — Demonstrates annotation styling for threat-surface notes and architectural trade-offs.",
    stack: ["TypeScript", "Policy Schema", "CLI"],
    architectureNodes: [
      { id: "ingress", label: "Ingress", detail: "Untrusted input arrives at the boundary layer." },
      { id: "parser", label: "Strict Parser", detail: "Rejects malformed payloads before domain logic runs." },
      { id: "policy", label: "Policy Gate", detail: "Evaluates explicit allow-list constraints." },
      { id: "sink", label: "Verified Sink", detail: "Executes only typed, validated operations." },
    ],
  },
  {
    id: "p2",
    code: "SPEC-02",
    title: "[DEMO] Local Audit Ledger",
    domain: "Systems",
    domains: ["Systems", "Software Eng"],
    year: "2026",
    status: "Concept",
    thesis:
      "Placeholder case study demonstrating structured event logging, deterministic ordering, and minimal storage overhead.",
    annotation:
      "fig. 02 — Example footnote explaining append-only invariants and verification trade-offs.",
    stack: ["Rust", "SQLite", "Docs"],
    architectureNodes: [
      { id: "producer", label: "Event Source", detail: "Emits structured, timestamped records." },
      { id: "hasher", label: "Chain Link", detail: "Links each entry to the previous digest." },
      { id: "store", label: "Append Log", detail: "Local immutable storage segment." },
      { id: "verify", label: "Verifier", detail: "Audits sequence integrity offline." },
    ],
  },
  {
    id: "p3",
    code: "SPEC-03",
    title: "[DEMO] Accessible Design Primitives",
    domain: "Software Eng",
    domains: ["Software Eng", "Open Source"],
    year: "2025",
    status: "Draft",
    thesis:
      "Placeholder case study exploring zero-dependency keyboard navigation patterns and semantic HTML building blocks.",
    annotation:
      "fig. 03 — Highlights focus-order discipline and reduced-motion behavior without heavy runtimes.",
    stack: ["React", "CSS", "ARIA"],
    architectureNodes: [
      { id: "tokens", label: "CSS Tokens", detail: "Single source of truth for contrast and spacing." },
      { id: "semantic", label: "HTML Core", detail: "Native landmarks and keyboard controls." },
      { id: "motion", label: "Motion Guard", detail: "Respects prefers-reduced-motion globally." },
      { id: "test", label: "A11y Audit", detail: "Automated + manual keyboard verification." },
    ],
  },
  {
    id: "p4",
    code: "SPEC-04",
    title: "[DEMO] Research Notebook Index",
    domain: "Open Source",
    domains: ["Open Source", "Cybersecurity"],
    year: "2025",
    status: "Concept",
    thesis:
      "Placeholder case study showing how version-controlled technical notes and reading digests stay searchable without a database.",
    annotation:
      "fig. 04 — Explores static indexing and long-term archival readability.",
    stack: ["Markdown", "Static Gen", "Git"],
    architectureNodes: [
      { id: "notes", label: "Source Notes", detail: "Plain text entries tracked in Git history." },
      { id: "schema", label: "Metadata Check", detail: "Validates required frontmatter at build time." },
      { id: "index", label: "Static Index", detail: "Pre-rendered lookup structure for fast browsing." },
      { id: "reader", label: "Reader View", detail: "Editorial typography with margin references." },
    ],
  },
];

export const DEMO_NOW = {
  updated: "[PLACEHOLDER: Month Year]",
  items: [
    "[DEMO] Refining core software engineering and systems fundamentals.",
    "[DEMO] Exploring web application security, threat modeling, and safe defaults.",
    "[DEMO] Designing this portfolio as an evolving engineering specification.",
  ],
} as const;

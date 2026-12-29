import type { ProjectEntry } from "@/lib/types";

/**
 * Real project records for Maharnish's portfolio.
 * Diagrams are conceptual illustrations of component responsibilities,
 * not exact implementation architectures. Only user-confirmed facts are stated.
 */
export const PROJECTS: readonly ProjectEntry[] = [
  {
    slug: "orbital",
    code: "PRJ-01",
    title: "ORBITAL",
    domain: "Threat Intelligence",
    domains: [
      "Threat Intelligence",
      "Cybersecurity",
      "Data Visualization",
      "Full-stack Engineering",
    ],
    status: "Active development",
    featured: true,
    thesis: "Making cyber threat intelligence accessible.",
    annotation: "Independent developer — AI-assisted implementation.",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Three.js", "Docker"],
    repoUrl: "https://github.com/Maharnishk/ORBITAL",
    diagram: {
      figureLabel: "Fig. 01 — Conceptual architecture",
      leftZoneLabel: "Intelligence sources",
      rightZoneLabel: "Presentation",
      nodes: [
        {
          id: "feeds",
          label: "Live security feeds",
          detail:
            "External security information sources whose context and provenance must be preserved.",
          boundary: "pre",
        },
        {
          id: "process",
          label: "Processing & provenance",
          detail:
            "Ingested events are processed and normalized while keeping their source context intact.",
          boundary: "pre",
        },
        {
          id: "store",
          label: "Storage",
          detail: "Processed intelligence is stored separately from ingestion and presentation.",
          boundary: "post",
        },
        {
          id: "globe",
          label: "Interactive globe",
          detail:
            "An interactive geographical visualization for exploring incidents and their signals.",
          boundary: "post",
        },
      ],
    },
    sections: {
      overview:
        "ORBITAL is an interactive cyber threat intelligence visualization platform designed to transform real-world security information into an accessible visual experience. By integrating live security feeds with interactive visualization and analytical interfaces, ORBITAL aims to bridge the gap between complex cybersecurity information and the people trying to understand it.",
      problem:
        "Cybersecurity incidents affect individuals, organizations, and communities worldwide. However, understanding these incidents often requires technical knowledge that many people do not possess.",
      motivation:
        "I started ORBITAL to explore whether understanding cybersecurity incidents could become as intuitive as exploring a map. My objective is to make security intelligence more approachable for students, researchers, professionals, and people without a technical background.",
      architecture:
        "ORBITAL combines full-stack development, security data processing, and interactive geographical visualization. Its architecture separates intelligence ingestion, data processing, storage, and visual presentation. The diagram above is a conceptual illustration of these responsibilities, not an exact implementation diagram.",
      decisions:
        "A central design consideration is preserving data provenance and clearly distinguishing real intelligence from simulated information. As the sole developer, I participate in product conception, technical direction, system architecture, frontend and backend development, security feed integration, visualization design, testing, and AI-assisted implementation.",
      challenges:
        "The interactive globe was one of the most significant technical challenges. Representing complex security information through a geographical interface requires balancing visual clarity, interaction quality, data integrity, and rendering performance.",
      securityConsiderations:
        "Security information should retain its source context. Visualizations should not imply greater certainty than the underlying intelligence supports.",
      outcomes:
        "The current feature set is functional according to the developer's observations. ORBITAL remains under active development, with the direction of growing it into a unified interactive platform that consolidates information from multiple cybersecurity intelligence feeds and makes it understandable to professionals, students, and non-technical users.",
    },
  },
  {
    slug: "reclaim",
    code: "PRJ-02",
    title: "reclaim",
    domain: "AI Infrastructure",
    domains: ["AI Infrastructure", "Software Reliability", "Developer Tooling"],
    status: "Active development",
    featured: true,
    thesis: "Recovery through evidence, not chronology.",
    annotation:
      "Independent developer — AI-assisted engineering. Release candidate v0.5.0-alpha.0 (developer-reported local verification: 342 passing tests, 52 test files).",
    stack: ["TypeScript", "Node.js", "SQLite", "Git", "Vitest"],
    repoUrl: "https://github.com/Maharnishk/reclaim",
    diagram: {
      figureLabel: "Fig. 02 — Conceptual architecture",
      leftZoneLabel: "Capture",
      rightZoneLabel: "Recovery",
      nodes: [
        {
          id: "snapshots",
          label: "Git snapshots",
          detail: "Recoverable Git checkpoints capture previous implementation states.",
          boundary: "pre",
        },
        {
          id: "history",
          label: "History & evidence",
          detail:
            "Persistent SQLite execution history records validation evidence and failure analysis.",
          boundary: "pre",
        },
        {
          id: "ranking",
          label: "Explainable ranking",
          detail:
            "Checkpoint ranking under strict, balanced, and exploratory recovery policies identifies promising states.",
          boundary: "post",
        },
        {
          id: "restore",
          label: "Isolated restore",
          detail:
            "Recovery happens in an isolated Git worktree, with a structured handoff — the original workspace is not overwritten.",
          boundary: "post",
        },
      ],
    },
    sections: {
      overview:
        "RECLAIM is a local-first, evidence-driven recovery engine designed to improve the reliability of AI-assisted software engineering. It combines recoverable Git snapshots, persistent execution history, validation evidence, failure analysis, and explainable checkpoint ranking to identify promising previous implementation states without overwriting the developer's original workspace.",
      problem:
        "AI coding agents introduce reliability challenges when sessions fail, become interrupted, or introduce regressions. Traditional Git checkpoints preserve code states, while agent session histories primarily preserve interactions. Neither inherently evaluates which previous state offers the strongest recovery opportunity.",
      motivation:
        "Initially inspired by a recovery-related issue in xAI's Grok Build, I wanted to move beyond restoring the latest checkpoint and investigate recovery decisions informed by engineering evidence.",
      architecture:
        "RECLAIM combines Git-based checkpoint capture, persistent SQLite execution history, validation evidence recording, failure analysis, explainable checkpoint ranking, strict, balanced, and exploratory recovery policies, isolated Git worktree restoration, and structured recovery handoffs. The diagram above is a conceptual illustration of this flow.",
      decisions:
        "I initiated the project and directed its development from problem identification through architecture, implementation, testing, and release preparation — including requirements definition, architectural decisions, database consistency evaluation, recovery workflow design, security hardening, version control, implementation review, and release validation. AI-assisted development tools were used throughout while I actively managed requirements, evaluated decisions, resolved failures, and validated implementations.",
      challenges:
        "Maintaining consistent and recoverable state across Git, SQLite, and external AI agent sessions is the central challenge. Git snapshot creation and SQLite transactions cannot be committed as a single atomic operation; interruptions can produce orphaned snapshots, unresolved event receipts, or inconsistent execution state. Addressing these scenarios required cooperative repository locking, persistent event deduplication, transactional state management, crash diagnostics, and developer-approved reconciliation mechanisms.",
      securityConsiderations:
        "RECLAIM prioritizes local-first operation, controlled checkpoint capture, sensitive-data protection, explainable recovery decisions, and preservation of the original workspace. Recovery occurs within isolated Git worktrees, and potentially inconsistent recovery states are surfaced through diagnostics and reconciliation mechanisms.",
      testingAndVerification:
        "Reported local verification for release candidate v0.5.0-alpha.0: 342 passing automated tests across 52 test files, 24 CLI commands, a versioned SQLite database, production packaging, and a successful local end-to-end recovery workflow using the packaged CLI. These are developer-reported local results for that release candidate, not independently audited metrics.",
      outcomes:
        "Implemented capabilities include automatic and manual checkpoint capture, controlled new-file inclusion, capture manifests, validation evidence, checkpoint ranking, recovery recommendations, isolated restoration, task continuation, recovery handoffs, crash reconciliation, and checkpoint retention. Remaining limitations: remote cross-platform verification, external security scanning, and comprehensive live Grok Build integration testing are still pending. The future direction is open-source, agent-agnostic reliability and recovery infrastructure for AI-assisted software engineering.",
    },
  },
  {
    slug: "phishdec",
    code: "PRJ-03",
    title: "PhishDec",
    domain: "Defensive Cybersecurity",
    domains: ["Defensive Cybersecurity", "Threat Detection", "Network Security"],
    status: "Completed",
    featured: false,
    thesis: "Identifying deception. Protecting trust.",
    annotation: "Independent developer. Defensive brand-protection toolkit.",
    stack: ["Python", "DNS / WHOIS enrichment", "crt.sh", "OpenCV", "Pillow", "HTML, JSON, CSV reporting"],
    repoUrl: "https://github.com/Maharnishk/Phishdec",
    diagram: {
      figureLabel: "Fig. 03 — Conceptual architecture",
      leftZoneLabel: "Targets & signals",
      rightZoneLabel: "Assessment",
      nodes: [
        {
          id: "targets",
          label: "Domains & QR codes",
          detail:
            "Look-alike domains and QR codes are the inputs under investigation.",
          boundary: "pre",
        },
        {
          id: "intel",
          label: "Intelligence collection",
          detail:
            "Domain analysis and intelligence enrichment gather signals from multiple sources.",
          boundary: "pre",
        },
        {
          id: "risk",
          label: "Risk assessment",
          detail:
            "Heuristic classification prioritizes further investigation. Scores are indicators, not proof.",
          boundary: "post",
        },
        {
          id: "report",
          label: "Structured report",
          detail: "Findings are presented as structured reports for follow-up decisions.",
          boundary: "post",
        },
      ],
    },
    sections: {
      overview:
        "PhishDec is a Python-based defensive cybersecurity toolkit for identifying potential brand impersonation, assessing suspicious domains, and investigating QR-code phishing threats. It consolidates relevant security signals into structured risk assessments.",
      problem:
        "Deceptive domains and QR codes can make it difficult for users to distinguish legitimate services from potentially malicious destinations.",
      architecture:
        "The project follows a modular architecture separating domain analysis, intelligence collection, risk assessment, QR-code investigation, monitoring, and report generation. Documented capabilities include defensive domain assessment, intelligence enrichment, heuristic risk classification, QR-code analysis, monitoring, and structured reporting. The diagram above is a conceptual illustration of this flow.",
      decisions:
        "Combine multiple intelligence sources instead of relying on a single indicator. Use heuristic assessments to prioritize further investigation, and structured reports to preserve relevant findings. I developed PhishDec independently as a defensive cybersecurity project exploring threat identification, intelligence enrichment, risk assessment, and security automation.",
      securityConsiderations:
        "Risk classifications are indicators for further investigation, not definitive proof of malicious activity. The project is intended for authorized brand protection, defensive monitoring, and security awareness.",
      outcomes:
        "The documented project provides command-line and programmatic interfaces, security assessment capabilities, monitoring, and structured reports. Intelligence availability and heuristic scoring can affect assessment quality; results require contextual interpretation, and detection accuracy has not been independently benchmarked.",
      lessonsLearned:
        "Effective security assessment depends not only on collecting information but also on evaluating its reliability and presenting it in a way that supports informed decisions.",
    },
  },
  {
    slug: "steganotool",
    code: "PRJ-04",
    title: "SteganoTool",
    domain: "Information Security",
    domains: ["Information Security", "Applied Cryptography", "Security Research"],
    status: "Completed",
    featured: false,
    thesis: "Exploring the boundaries of digital information.",
    annotation: "Independent developer. Educational research toolkit.",
    stack: ["Python", "cryptography (AES-256-GCM)", "Pillow", "pypdf", "soundfile"],
    repoUrl: "https://github.com/Maharnishk/Steganotool",
    diagram: {
      figureLabel: "Fig. 04 — Conceptual architecture",
      leftZoneLabel: "Media & formats",
      rightZoneLabel: "Protection",
      nodes: [
        {
          id: "media",
          label: "Digital media input",
          detail:
            "Images, audio, QR codes, text, PDF, and Git-backed content — six format categories under one architecture.",
          boundary: "pre",
        },
        {
          id: "formats",
          label: "Format-specific modules",
          detail:
            "Per-format handling built on shared functionality and consistent application interfaces.",
          boundary: "pre",
        },
        {
          id: "encrypt",
          label: "Authenticated encryption",
          detail:
            "AES-256-GCM authenticated encryption provides the shared cryptographic layer.",
          boundary: "post",
        },
        {
          id: "api",
          label: "CLI / Python API",
          detail: "Functionality is exposed through command-line and Python interfaces.",
          boundary: "post",
        },
      ],
    },
    sections: {
      overview:
        "SteganoTool is a Python-based educational research toolkit exploring the relationship between steganography, cryptography, and digital information representation. It brings together multiple categories of digital formats under a unified application architecture.",
      problem:
        "Digital formats introduce distinct constraints around information capacity, integrity, compatibility, and preservation. Understanding these constraints is valuable when studying information security, digital forensics, and steganalysis.",
      architecture:
        "The project uses format-specific modules supported by shared cryptographic functionality and consistent application interfaces. The diagram above is a conceptual illustration of this structure, not an exact implementation diagram.",
      decisions:
        "SteganoTool incorporates AES-256-GCM authenticated encryption and exposes functionality through command-line and Python interfaces. The project emphasizes format limitations, input validation, and consistent handling of supported digital media. I developed it independently as an exploration of information security, applied cryptography, digital media formats, and modular software engineering.",
      securityConsiderations:
        "The project investigates the distinction between information confidentiality and information concealment. Documented defensive considerations include malformed inputs, resource consumption, password handling, and processing untrusted files.",
      testingAndVerification:
        "The repository includes automated tests, round-trip examples, and documented integrity checks.",
      outcomes:
        "Information preservation depends on the underlying format and subsequent transformations; compression, sanitization, and external software can affect reliability. The project does not claim guaranteed undetectability or independently audited cryptographic security.",
      lessonsLearned:
        "Information security requires understanding how information is represented, processed, transformed, and validated throughout a system.",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

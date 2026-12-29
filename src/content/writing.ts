import type { WritingEntry } from "@/lib/types";

/**
 * Placeholder article template entries to validate /writing and /writing/[slug].
 * No fabricated published essays—replace with real articles during Phase 4.
 */
export const WRITING_ENTRIES: readonly WritingEntry[] = [
  {
    slug: "article-template",
    code: "NOTE-01",
    title: "[TEMPLATE] Structuring a Security Engineering Note",
    description:
      "Placeholder publication template demonstrating headings, prose measure, code presentation, technical figures, and references.",
    publishedAt: "[PLACEHOLDER: YYYY-MM-DD]",
    topic: "Cybersecurity",
    status: "Draft Template",
    blocks: [
      {
        type: "paragraph",
        text: "[PLACEHOLDER: Opening paragraph framing the technical question, vulnerability class, or systems concept clearly for engineers.]",
      },
      { type: "heading", id: "context", text: "01 · Context & Threat Model" },
      {
        type: "paragraph",
        text: "[PLACEHOLDER: Explain assumptions, trust boundaries, and the exact failure mode under investigation.]",
      },
      {
        type: "code",
        language: "ts",
        caption: "Example code block presentation (template snippet)",
        content: `export function isAllowedOrigin(origin: string, allowList: Set<string>): boolean {
  return allowList.has(origin);
}`,
      },
      {
        type: "figure",
        label: "Fig. 01",
        caption: "Technical figure callout placeholder",
        note: "[PLACEHOLDER: Insert a concise diagram or measurement note when authoring a real essay.]",
      },
      { type: "heading", id: "takeaways", text: "02 · Engineering Takeaways" },
      {
        type: "paragraph",
        text: "[PLACEHOLDER: Summarize the verified conclusion and actionable lessons without filler.]",
      },
    ],
    references: [
      "[PLACEHOLDER: Primary documentation, RFC, or research paper reference.]",
    ],
  },
];

export function getWritingBySlug(slug: string): WritingEntry | undefined {
  return WRITING_ENTRIES.find((w) => w.slug === slug);
}

/** Compute approximate reading time purely from actual article text blocks. */
export function estimateReadingMinutes(entry: WritingEntry): number {
  const words = entry.blocks
    .map((block) => {
      if (block.type === "paragraph" || block.type === "heading") {
        return block.text;
      }
      if (block.type === "code") {
        return block.content;
      }
      return `${block.caption} ${block.note}`;
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

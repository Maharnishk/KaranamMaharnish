import type { WritingEntry } from "@/lib/types";

/**
 * No articles have been published yet. The writing routes render nothing
 * (404) while this list is empty; add entries here to publish.
 */
export const WRITING_ENTRIES: readonly WritingEntry[] = [];

export function getWritingBySlug(slug: string): WritingEntry | undefined {
  return WRITING_ENTRIES.find((entry) => entry.slug === slug);
}

export function estimateReadingMinutes(entry: WritingEntry): number {
  const words = entry.blocks.reduce((count, block) => {
    if (block.type === "code") return count + block.content.split(/\s+/).length;
    if (block.type === "figure") return count + block.note.split(/\s+/).length;
    return count + block.text.split(/\s+/).length;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}

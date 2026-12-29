import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical writing, security notes, and research articles.",
};

export default function WritingPage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">02 · Technical Writing</p>
      <h1 className="type-display mt-3 text-ink">Writing & Research</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        [PLACEHOLDER: Local, version-controlled technical essays and security
        research notes will live under src/content/writing/.]
      </p>
    </section>
  );
}

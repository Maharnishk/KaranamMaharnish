import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected engineering projects, case studies, and open-source work.",
};

export default function WorkPage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">01 · Work & Open Source</p>
      <h1 className="type-display mt-3 text-ink">Selected Work</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        [PLACEHOLDER: Filterable engineering ledger and open-source
        contributions index. Real projects will be integrated in Phase 4.]
      </p>
    </section>
  );
}

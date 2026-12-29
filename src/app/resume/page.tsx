import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Engineering résumé and printable overview.",
};

export default function ResumePage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">05 · Résumé</p>
      <h1 className="type-display mt-3 text-ink">Résumé</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        [PLACEHOLDER: Printable résumé layout and verified PDF download link
        will be added in Phase 4.]
      </p>
    </section>
  );
}

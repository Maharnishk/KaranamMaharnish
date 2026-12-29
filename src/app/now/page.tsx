import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
  description: "Current projects, research areas, and learning focus.",
};

export default function NowPage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">04 · Now</p>
      <h1 className="type-display mt-3 text-ink">Now</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        [PLACEHOLDER: Current projects, active learning, and security/systems
        topics under study. Updated manually in version control.]
      </p>
    </section>
  );
}

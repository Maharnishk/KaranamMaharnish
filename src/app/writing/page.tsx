import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WRITING_ENTRIES, estimateReadingMinutes } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical writing, security engineering notes, and research digests.",
};

export default function WritingPage() {
  // Unpublished at launch: route stays unavailable until entries exist.
  if (WRITING_ENTRIES.length === 0) {
    notFound();
  }
  return (
    <section className="arch-container py-12 sm:py-16">
      <div className="border-b border-hairline pb-8">
        <p className="type-meta text-signal">[02.WRITING] — Publication Index</p>
        <h1 className="type-display mt-3 text-ink">Writing &amp; Research</h1>
        <p className="mt-5 max-w-[var(--measure-prose)] text-base leading-relaxed text-ink-secondary">
          Long-form technical notes, architecture write-ups, and cybersecurity
          research.
        </p>
      </div>

      <div className="divide-y divide-hairline border-b border-hairline">
        {WRITING_ENTRIES.map((entry) => {
          const readMins = estimateReadingMinutes(entry);
          return (
            <article key={entry.slug} className="spec-kinetic-row py-8">
              <Link href={`/writing/${entry.slug}`} className="group block">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="type-meta text-signal">
                    {entry.code} · {entry.topic}
                  </span>
                  <span className="type-meta text-ink-muted">
                    {entry.publishedAt} · {readMins} min read · {entry.status}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-tight text-ink transition-colors group-hover:text-signal">
                  {entry.title}
                </h2>
                <p className="mt-3 max-w-[var(--measure-prose)] text-sm leading-relaxed text-ink-secondary">
                  {entry.description}
                </p>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

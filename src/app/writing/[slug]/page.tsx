import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  WRITING_ENTRIES,
  estimateReadingMinutes,
  getWritingBySlug,
} from "@/content/writing";

export function generateStaticParams() {
  return WRITING_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWritingBySlug(slug);
  if (!entry) return { title: "Article Not Found" };
  return {
    title: entry.title,
    description: entry.description,
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const entry = getWritingBySlug(slug);

  if (!entry) {
    notFound();
  }

  const readMins = estimateReadingMinutes(entry);

  return (
    <article className="arch-container py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <Link
          href="/writing"
          className="type-meta text-ink-secondary transition-colors hover:text-signal"
        >
          ← Back to Writing
        </Link>
        <span className="type-meta text-ink-muted">
          {entry.code} · {entry.status}
        </span>
      </div>

      <header className="max-w-[48rem] border-b border-hairline pb-10">
        <p className="type-meta text-signal">
          {entry.topic} · {entry.publishedAt} · {readMins} min read
        </p>
        <h1 className="type-display mt-3 text-ink">{entry.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-secondary">
          {entry.description}
        </p>
      </header>

      <div className="mt-10 max-w-[var(--measure-prose)] space-y-6">
        {entry.blocks.map((block, idx) => {
          if (block.type === "heading") {
            return (
              <h2
                key={block.id}
                id={block.id}
                className="pt-4 font-display text-3xl leading-tight text-ink"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === "code") {
            return (
              <figure key={`code-${idx}`} className="border border-hairline bg-raised">
                <div className="flex items-center justify-between border-b border-hairline px-4 py-2">
                  <span className="type-meta text-ink-muted">
                    {block.language}
                  </span>
                  {block.caption && (
                    <span className="text-xs text-ink-muted">
                      {block.caption}
                    </span>
                  )}
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink">
                  <code>{block.content}</code>
                </pre>
              </figure>
            );
          }

          if (block.type === "figure") {
            return (
              <figure
                key={`fig-${idx}`}
                className="border border-hairline bg-raised/50 p-5"
              >
                <figcaption className="type-meta text-signal">
                  {block.label} · {block.caption}
                </figcaption>
                <p className="mt-2 text-sm text-ink-secondary">{block.note}</p>
              </figure>
            );
          }

          return (
            <p key={`p-${idx}`} className="text-base leading-relaxed text-ink-secondary">
              {block.text}
            </p>
          );
        })}
      </div>

      {entry.references.length > 0 && (
        <section className="mt-14 max-w-[var(--measure-prose)] border-t border-hairline pt-6">
          <h2 className="type-meta text-signal">References</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink-secondary">
            {entry.references.map((ref) => (
              <li key={ref}>{ref}</li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}

import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [{ slug: "placeholder-spec" }];
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;

  if (slug !== "placeholder-spec") {
    notFound();
  }

  return (
    <article className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">Case Study Template · {slug}</p>
      <h1 className="type-display mt-3 text-ink">[PLACEHOLDER: Project Title]</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        Structured engineering narrative placeholder: Problem statement,
        Motivation, System architecture, Technical decisions, Implementation
        challenges, Security considerations, Testing & verification, Outcomes,
        Lessons learned, and Repository/Live links.
      </p>
    </article>
  );
}

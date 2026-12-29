import type { Metadata } from "next";
import Link from "next/link";
import { NOW_DATA } from "@/content/site";

export const metadata: Metadata = {
  title: "Now",
  description: "Current projects, learning areas, and ongoing research notes.",
  openGraph: {
    title: "Now | Karanam Maharnish",
    description:
      "In progress: ORBITAL and reclaim, current learning, and areas of exploration.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function NowPage() {
  return (
    <section className="arch-container py-12 sm:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="type-meta text-signal">[03.NOW] — Living Snapshot</p>
          <h1 className="type-display mt-3 text-ink">
            In <span className="italic">progress.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-secondary">
            {NOW_DATA.summary}
          </p>
          <p className="mt-5 type-meta text-ink-muted">
            Last updated: {NOW_DATA.updatedAt}
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {NOW_DATA.items.map((item, idx) => (
              <li
                key={item.category}
                className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="type-meta text-signal sm:col-span-3">
                  0{idx + 1} · {item.category}
                </span>
                <p className="text-base leading-relaxed text-ink-secondary sm:col-span-9">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/contact"
              className="type-meta text-ink underline underline-offset-4 hover:text-signal"
            >
              Get in touch regarding current work ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

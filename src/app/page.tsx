import Link from "next/link";
import { SITE_PROFILE } from "@/content/site";

const ROUTES = [
  { href: "/work", id: "01", label: "Work & Open Source" },
  { href: "/writing", id: "02", label: "Technical Writing" },
  { href: "/about", id: "03", label: "About & Experience" },
  { href: "/now", id: "04", label: "Now" },
  { href: "/resume", id: "05", label: "Résumé" },
  { href: "/contact", id: "06", label: "Contact" },
] as const;

export default function HomePage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:border-r lg:border-hairline lg:pr-8">
          <p className="type-meta text-signal">Phase 1 · Architecture Scaffold</p>
          <p className="mt-4 text-sm text-ink-secondary">{SITE_PROFILE.degree}</p>
          <p className="mt-1 text-sm text-ink-muted">{SITE_PROFILE.location}</p>
          <p className="mt-6 text-xs text-ink-muted">
            Final homepage composition is intentionally unlocked pending Phase 2
            browser prototype review (Directions A, B, and C).
          </p>
        </div>

        <div className="lg:col-span-8">
          <h1 className="type-display text-ink">{SITE_PROFILE.name}</h1>
          <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
            {SITE_PROFILE.positioning}
          </p>

          <div className="mt-12 border-t border-hairline">
            {ROUTES.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="flex items-baseline justify-between border-b border-hairline py-4 transition-colors hover:bg-raised/60"
              >
                <span className="flex items-baseline gap-4">
                  <span className="type-meta text-ink-muted">{route.id}</span>
                  <span className="text-base text-ink">{route.label}</span>
                </span>
                <span className="type-meta text-signal">{route.href}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

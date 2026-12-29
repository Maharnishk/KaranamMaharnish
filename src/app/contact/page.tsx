import type { Metadata } from "next";
import { SITE_PROFILE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Zero-backend contact channels and public links.",
};

export default function ContactPage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">06 · Contact</p>
      <h1 className="type-display mt-3 text-ink">Contact</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        Zero-backend contact mechanism: direct email and public engineering
        profiles. No server form handler or third-party tracker.
      </p>
      <dl className="mt-10 max-w-xl divide-y divide-hairline border-y border-hairline">
        <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
          <dt className="type-meta text-ink-muted">Email</dt>
          <dd className="text-sm text-ink">{SITE_PROFILE.email}</dd>
        </div>
        <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
          <dt className="type-meta text-ink-muted">GitHub</dt>
          <dd className="text-sm text-ink">{SITE_PROFILE.githubUrl}</dd>
        </div>
        <div className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between">
          <dt className="type-meta text-ink-muted">LinkedIn</dt>
          <dd className="text-sm text-ink">{SITE_PROFILE.linkedinUrl}</dd>
        </div>
      </dl>
    </section>
  );
}

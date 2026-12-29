import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/copy-email-button";
import { SITE_PROFILE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Zero-backend contact channels, direct email, and public profiles.",
};

export default function ContactPage() {
  return (
    <section className="arch-container py-12 sm:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="type-meta text-signal">[06.CONTACT] — Zero-Backend</p>
          <h1 className="type-display mt-3 text-ink">
            Start a <span className="italic">conversation.</span>
          </h1>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-ink-secondary">
            Direct email and public engineering profiles only. No contact form
            backend, no database, and no third-party tracking.
          </p>
          <p className="mt-4 type-meta text-signal">
            {SITE_PROFILE.availability}
          </p>
        </div>

        <div className="lg:col-span-7">
          <dl className="divide-y divide-hairline border-y border-hairline">
            <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <dt className="type-meta text-ink-muted">Email</dt>
                <dd className="mt-1 text-base text-ink">{SITE_PROFILE.email}</dd>
              </div>
              <CopyEmailButton email={SITE_PROFILE.email} />
            </div>

            {SITE_PROFILE.socialLinks.map((link) => (
              <div
                key={link.label}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="type-meta text-ink-muted">{link.label}</dt>
                <dd className="text-sm text-ink-secondary">
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink underline underline-offset-4 hover:text-signal"
                    >
                      {link.value} ↗
                    </a>
                  ) : (
                    <span>{link.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

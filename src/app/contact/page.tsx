import type { Metadata } from "next";
import { CopyEmailButton } from "@/components/copy-email-button";
import { SITE_PROFILE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Zero-backend contact channels, direct email, and public profiles.",
  openGraph: {
    title: "Contact | Karanam Maharnish",
    description:
      "Let's connect: internships, open-source collaborations, and research discussions around cybersecurity, software, and systems engineering.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <section className="arch-container py-12 sm:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="type-meta text-signal">[05.CONTACT] — Zero-Backend</p>
          <h1 className="type-display mt-3 text-ink">
            Let&apos;s <span className="italic">connect.</span>
          </h1>
          <p className="mt-3 font-display text-2xl italic leading-snug text-ink-secondary">
            Meaningful engineering begins with a conversation.
          </p>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-ink-secondary">
            I&apos;m open to internship opportunities, open-source
            collaborations, research discussions and conversations around
            cybersecurity, software and systems engineering.
          </p>
          <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-ink-muted">
            Direct email and public engineering profiles only. No contact form
            backend, no database, and no third-party tracking.
          </p>
        </div>

        <div className="lg:col-span-7">
          <dl className="divide-y divide-hairline border-y border-hairline">
            <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
              <dt className="type-meta text-ink-muted">Email</dt>
              <dd className="flex flex-wrap items-center gap-4 text-base">
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="text-ink underline underline-offset-4 hover:text-signal"
                >
                  {SITE_PROFILE.email}
                </a>
                <CopyEmailButton email={SITE_PROFILE.email} />
              </dd>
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

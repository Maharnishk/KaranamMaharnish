import type { Metadata } from "next";
import { SITE_PROFILE } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, engineering focus, education, and experience.",
};

export default function AboutPage() {
  return (
    <section className="arch-container py-14 sm:py-20">
      <p className="type-meta text-signal">03 · About & Experience</p>
      <h1 className="type-display mt-3 text-ink">About</h1>
      <p className="mt-6 max-w-[var(--measure-prose)] text-ink-secondary">
        {SITE_PROFILE.positioning}
      </p>
      <div className="mt-10 border-t border-hairline pt-6 text-sm text-ink-muted">
        <p>[PLACEHOLDER: Education timeline, experience, and core interests.]</p>
      </div>
    </section>
  );
}

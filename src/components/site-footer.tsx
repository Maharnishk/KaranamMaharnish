import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="arch-container flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-meta text-ink-muted">
          Phase 1 Scaffold · The Annotated Specification
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/now"
            className="type-meta text-ink-secondary transition-colors hover:text-ink"
          >
            Now
          </Link>
          <Link
            href="/resume"
            className="type-meta text-ink-secondary transition-colors hover:text-ink"
          >
            Résumé
          </Link>
          <Link
            href="/contact"
            className="type-meta text-ink-secondary transition-colors hover:text-ink"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

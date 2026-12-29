import Link from "next/link";
import { SITE_PROFILE } from "@/content/site";

const FOOTER_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/now", label: "Now" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="arch-container flex flex-col gap-5 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-meta text-ink">
            {SITE_PROFILE.name}{" "}
            <span className="text-ink-muted">/ {SITE_PROFILE.specLabel}</span>
          </p>
          <p className="mt-1.5 text-xs text-ink-muted">{SITE_PROFILE.role}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="type-nav inline-flex min-h-9 items-center text-ink-secondary transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

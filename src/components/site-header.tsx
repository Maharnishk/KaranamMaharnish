import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const PRIMARY_NAV = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/now", label: "Now" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-hairline bg-canvas">
      <div className="arch-container flex min-h-14 flex-wrap items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="type-meta text-ink transition-colors hover:text-signal"
        >
          Maharnish
          <span className="text-ink-muted"> / spec-01</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="type-meta text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

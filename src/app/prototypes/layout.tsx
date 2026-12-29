import Link from "next/link";
import { notFound } from "next/navigation";
import "./prototypes.css";

/**
 * Prototypes layout.
 * Guards against accidental exposure in production builds.
 * Delete src/app/prototypes/ entirely prior to Phase 6 release.
 */
export default function PrototypesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {children}

      <aside
        aria-label="Prototype switcher"
        className="proto-switcher"
      >
        <span className="type-meta px-2 text-ink-muted">Proto</span>
        <Link
          href="/prototypes/a"
          className="type-meta px-2 py-1 text-ink-secondary hover:bg-inset hover:text-ink"
        >
          A
        </Link>
        <Link
          href="/prototypes/b"
          className="type-meta px-2 py-1 text-ink-secondary hover:bg-inset hover:text-ink"
        >
          B
        </Link>
        <Link
          href="/prototypes/c"
          className="type-meta px-2 py-1 text-ink-secondary hover:bg-inset hover:text-ink"
        >
          C
        </Link>
        <Link
          href="/"
          className="type-meta border-l border-hairline px-2 py-1 text-ink-muted hover:text-signal"
        >
          Exit
        </Link>
      </aside>
    </div>
  );
}

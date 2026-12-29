"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_PROFILE } from "@/content/site";

const QUICK_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

const INDEX_LINKS = [
  { href: "/", num: "00", label: "Home" },
  { href: "/work", num: "01", label: "Selected Work" },
  { href: "/about", num: "02", label: "About" },
  { href: "/now", num: "03", label: "Now" },
  { href: "/resume", num: "04", label: "Résumé" },
  { href: "/contact", num: "05", label: "Contact" },
] as const;

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = document.querySelectorAll<HTMLElement>("main, footer");
    background.forEach((el) => {
      el.inert = true;
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      background.forEach((el) => {
        el.inert = false;
      });
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-[2px]">
        <div className="arch-container flex min-h-14 items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className="type-meta text-ink transition-colors hover:text-signal"
          >
            {SITE_PROFILE.monogram} <span className="text-ink-muted">/</span>{" "}
            <span className="text-signal">{SITE_PROFILE.specLabel}</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 md:flex"
            >
              {QUICK_LINKS.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`type-nav inline-flex min-h-9 items-center transition-colors ${
                      active
                        ? "text-signal underline underline-offset-4"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <ThemeToggle />

            <button
              ref={triggerRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls="global-index-menu"
              className="type-nav inline-flex min-h-9 items-center border border-ink px-3 py-1.5 text-ink transition-colors duration-150 hover:bg-ink hover:text-canvas"
            >
              {menuOpen ? "Close" : "Index"}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={dialogRef}
          id="global-index-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation index"
          className="spec-inverted fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-4">
            <span className="type-meta spec-inverted-muted">
              Navigation Index · {SITE_PROFILE.specLabel}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={closeMenu}
              className="type-nav spec-inverted-border inline-flex min-h-9 items-center border px-3 py-1.5 transition-opacity hover:opacity-75"
            >
              Close [Esc]
            </button>
          </div>

          <nav
            aria-label="Full navigation index"
            className="mx-auto my-8 flex w-full max-w-[96rem] flex-col"
          >
            {INDEX_LINKS.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="spec-inverted-border flex items-baseline justify-between gap-6 border-b py-3 font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[0.98] transition-opacity hover:opacity-70"
                >
                  <span className="flex items-baseline gap-5 sm:gap-7">
                    <span className="type-meta spec-inverted-muted">
                      {item.num}
                    </span>
                    <span className={active ? "italic" : ""}>{item.label}</span>
                  </span>
                  {active && (
                    <span className="type-meta spec-inverted-muted hidden sm:inline">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mx-auto flex w-full max-w-[96rem] flex-wrap items-center justify-between gap-4">
            <span className="type-meta spec-inverted-muted">
              {SITE_PROFILE.email}
            </span>
            <span className="type-meta spec-inverted-muted">
              {SITE_PROFILE.role}
            </span>
          </div>
        </div>
      )}
    </>
  );
}

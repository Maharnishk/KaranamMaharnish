"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "maharnish-theme";
const THEME_EVENT = "portfolio:theme-change";

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    // Theme is applied pre-paint by the theme-init script in the root layout; sync state here.
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        document.documentElement.dataset.theme = saved;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }

    const sync = () => setTheme(readTheme());
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  function handleToggle() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
    setTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const nextLabel = theme === "light" ? "Dark" : "Light";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={theme === "dark"}
      aria-label={`Switch to ${theme === "light" ? "graphite dark" : "warm archival light"} theme`}
      className="type-nav inline-flex min-h-9 items-center gap-2 border border-hairline px-2.5 py-1.5 text-ink-secondary transition-colors duration-150 hover:border-ink hover:text-ink"
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 border border-current ${
          theme === "dark" ? "bg-signal border-signal" : "bg-ink border-ink"
        }`}
      />
      <span>{theme === "light" ? "Light" : "Dark"}</span>
      <span className="sr-only">(click for {nextLabel} mode)</span>
    </button>
  );
}

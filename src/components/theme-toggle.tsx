"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const THEME_EVENT = "portfolio:theme-change";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const sync = () => {
      const current =
        document.documentElement.dataset.theme === "light" ? "light" : "dark";
      setTheme(current);
    };
    sync();
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);

  function handleToggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Switch to ${theme === "dark" ? "light archival" : "dark graphite"} theme`}
      className="type-meta border border-hairline px-2.5 py-1 text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink"
    >
      {theme === "dark" ? "Theme: Dark" : "Theme: Light"}
    </button>
  );
}

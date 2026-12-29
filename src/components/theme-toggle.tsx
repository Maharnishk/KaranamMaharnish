"use client";

import { useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  function handleToggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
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

"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="type-meta border border-ink px-3 py-1.5 text-ink transition-colors hover:bg-ink hover:text-canvas"
    >
      {copied ? "Copied" : "Copy Email"}
    </button>
  );
}

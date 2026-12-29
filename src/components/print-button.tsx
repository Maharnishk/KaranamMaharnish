"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print type-meta border border-ink px-4 py-2 text-ink transition-colors hover:bg-ink hover:text-canvas"
    >
      Print / Save PDF
    </button>
  );
}

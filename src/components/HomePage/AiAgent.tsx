"use client";

import { useState } from "react";

// Placeholder shell for the BloodLink Assistant chat.
// The conversation logic / AI backend can be wired in here later.
export default function AiAgent() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="BloodLink Assistant"
          className="w-[320px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_28px_rgba(36,37,43,0.13)]"
        >
          <div className="bg-brand px-5 py-4">
            <p className="text-sm font-semibold text-white">
              BloodLink Assistant
            </p>
            <p className="mt-0.5 text-xs text-white/80">
              Ask about donors, requests or eligibility.
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="text-sm leading-5 text-subtle">
              Hi! The assistant is not connected yet. Chat logic will be
              implemented here.
            </p>
            <input
              type="text"
              placeholder="How can our team assist you?"
              className="mt-3 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none"
            />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(198,40,61,0.3)] transition-colors hover:bg-brand-dark"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M13 8H7" />
          <path d="M17 12H7" />
        </svg>
        BloodLink Assistant
      </button>
    </div>
  );
}

"use client";

import Link from "next/link";

// Shown when a dashboard page throws (e.g. a temporary MongoDB connection error).
export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[320px] items-center justify-center p-6">
      <div className="w-full max-w-[420px] rounded-xl border border-line bg-card p-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFEDEC] text-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-6 w-6" aria-hidden="true">
            <path d="M12 8v5" />
            <path d="M12 17h.01" />
            <circle cx="12" cy="12" r="9" />
          </svg>
        </span>

        <h1 className="mt-4 text-lg font-semibold text-ink">
          Something went wrong
        </h1>
        <p className="mt-1 text-sm leading-5 text-subtle">
          The dashboard could not load. This is often a temporary connection
          problem - try again.
        </p>
        {error.digest && (
          <p className="mt-1 text-[11px] text-subtle">Error id: {error.digest}</p>
        )}

        <div className="mt-5 flex justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="h-9 rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex h-9 items-center rounded-md border border-line bg-card px-4 text-[13px] font-medium text-ink transition-colors hover:bg-paper"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

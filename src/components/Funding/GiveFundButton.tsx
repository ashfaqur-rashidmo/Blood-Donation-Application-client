"use client";

import { useState } from "react";
import { toast } from "sonner";

const PRESETS = [100, 500, 1000, 2000];

export default function GiveFundButton() {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function continueToPayment() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/fundings/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.url) {
        throw new Error(data.message || "Could not start the payment");
      }

      window.location.href = data.url; // Stripe Checkout
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      toast.error(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 items-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        Give Fund
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-5">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="give-fund-title"
            className="w-full max-w-[400px] rounded-xl bg-white p-6 shadow-xl"
          >
            <h2 id="give-fund-title" className="text-base font-semibold text-ink">
              Give Fund
            </h2>
            <p className="mt-1 text-sm leading-5 text-subtle">
              Support BloodLink. You will be redirected to Stripe to pay
              securely.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {PRESETS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(String(value))}
                  className={`h-8 rounded-md px-3 text-[13px] transition-colors ${
                    amount === String(value)
                      ? "bg-brand font-semibold text-white"
                      : "border border-line bg-white text-ink hover:bg-paper"
                  }`}
                >
                  ৳{value}
                </button>
              ))}
            </div>

            <label className="mt-4 block text-[13px] leading-4 font-medium text-ink">
              Amount (৳)
              <input
                type="number"
                min={1}
                max={1000}
                step={1}
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
              />
            </label>

            {error && (
              <p role="alert" className="mt-3 text-sm text-brand">
                {error}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-9 rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={continueToPayment}
                disabled={loading}
                className="h-9 rounded-md bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Redirecting..." : "Continue to Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

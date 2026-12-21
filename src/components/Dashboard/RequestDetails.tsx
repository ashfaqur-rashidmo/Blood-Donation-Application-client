"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { API_URL } from "@/lib/Extra-Data";
import { formatDate, formatTime } from "@/lib/format";

const statusStyles: Record<string, string> = {
  pending: "bg-[#FDF3E1] text-[#A66A0B]",
  inprogress: "bg-[#E8EFFC] text-[#2F6BD8]",
  done: "bg-[#E8F5EE] text-[#23865B]",
  canceled: "bg-[#F3F2F0] text-[#6E717C]",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  inprogress: "In Progress",
  done: "Done",
  canceled: "Canceled",
};

export type RequestDetailsData = {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage?: string;
  status: string;
  requester?: { userId?: string; name: string; email: string };
  donor?: { name: string; email: string } | null;
};

export type Viewer = { id: string; name: string; email: string };

// Small icon used by every info row.
function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-2.5">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 h-4 w-4 shrink-0 text-subtle"
        aria-hidden="true"
      >
        {icon}
      </svg>
      <div className="min-w-0">
        <p className="text-xs leading-4 text-subtle">{label}</p>
        <p className="mt-0.5 text-sm leading-5 break-words text-ink">{value}</p>
      </div>
    </div>
  );
}

export default function RequestDetails({
  id,
  backHref,
  viewer,
}: {
  id: string;
  backHref?: string;
  viewer: Viewer;
}) {
  const [request, setRequest] = useState<RequestDetailsData | null>(null);
  const [error, setError] = useState("");
  const [donateOpen, setDonateOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(`${API_URL}/donation-requests/${id}`, {
          credentials: "include",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || "Could not load the request");
        setRequest(body);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      }
    }

    load();
    return () => controller.abort();
  }, [id]);

  // Confirm donation: pending -> inprogress and this user becomes the donor.
  async function confirmDonation() {
    setSubmitting(true);
    setActionError("");

    try {
      const res = await fetch(`${API_URL}/donation-request/${id}/assign`, {
        method: "PATCH",
        credentials: "include",
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(body.message || "Could not confirm the donation");

      toast.success("You are now the donor for this request");
      setRequest((prev) =>
        prev
          ? {
              ...prev,
              status: "inprogress",
              donor: { name: viewer.name, email: viewer.email },
            }
          : prev,
      );
      setDonateOpen(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setActionError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  const canDonate =
    request?.status === "pending" && request.requester?.userId !== viewer.id;

  return (
    <div className="mx-auto w-full max-w-[720px]">
      {backHref && (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs text-subtle transition-colors hover:text-ink"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to Donation Requests
        </Link>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {!error && !request && <p className="mt-4 text-sm text-subtle">Loading...</p>}

      {request && (
        <div className="mt-4 rounded-xl border border-line bg-white p-6">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-6 items-center rounded-full bg-[#FFEDEC] px-2.5 text-xs font-semibold text-brand">
                  {request.bloodGroup}
                </span>
                <h1 className="text-xl leading-7 font-bold text-ink">
                  {request.recipientName}
                </h1>
                <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] leading-4 font-semibold ${statusStyles[request.status] ?? statusStyles.pending}`}>
                  {statusLabels[request.status] ?? request.status}
                </span>
              </div>
              <p className="mt-1 text-sm leading-5 text-subtle">
                {request.hospitalName} - {request.recipientUpazila}, {request.recipientDistrict}
              </p>
            </div>

            {canDonate && (
              <button
                type="button"
                onClick={() => setDonateOpen(true)}
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
                  <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
                  <path d="m2 15 6 6" />
                  <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
                </svg>
                Donate Now
              </button>
            )}
          </div>

          {/* Schedule + requester */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-sm leading-5 font-semibold text-ink">
                Donation Schedule &amp; Location
              </h2>
              <div className="mt-3 space-y-3">
                <InfoRow
                  label="Hospital"
                  value={request.hospitalName}
                  icon={<><path d="M12 6v4" /><path d="M14 8h-4" /><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" /><path d="M4 21h16" /><path d="M8 21v-4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4" /></>}
                />
                <InfoRow
                  label="Full Address"
                  value={request.fullAddress}
                  icon={<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>}
                />
                <InfoRow
                  label="Donation Date &amp; Time"
                  value={`${formatDate(request.donationDate)} - ${formatTime(request.donationTime)}`}
                  icon={<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M8 2v4M16 2v4M3 10h18" /></>}
                />
                {request.donor && (
                  <InfoRow
                    label="Assigned Donor"
                    value={`${request.donor.name} (${request.donor.email})`}
                    icon={<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>}
                  />
                )}
              </div>
            </div>

            <div>
              <h2 className="text-sm leading-5 font-semibold text-ink">
                Requester Information
              </h2>
              <div className="mt-3 space-y-3">
                <InfoRow
                  label="Requested By"
                  value={request.requester?.name ?? "—"}
                  icon={<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>}
                />
                <InfoRow
                  label="Requester Email"
                  value={request.requester?.email ?? "—"}
                  icon={<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>}
                />
                <InfoRow
                  label="District &amp; Upazila"
                  value={`${request.recipientDistrict} - ${request.recipientUpazila}`}
                  icon={<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>}
                />
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="mt-6 rounded-lg bg-paper p-4">
            <p className="text-xs leading-4 font-semibold text-ink">
              Request Message
            </p>
            <p className="mt-1 text-sm leading-5 text-subtle">
              {request.requestMessage || "No message provided."}
            </p>
          </div>
        </div>
      )}

      {/* Donate confirmation modal */}
      {donateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-5">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donate-title"
            className="w-full max-w-[400px] rounded-xl bg-white p-6 shadow-xl"
          >
            <h2 id="donate-title" className="text-base font-semibold text-ink">
              Confirm Donation
            </h2>
            <p className="mt-1 text-sm leading-5 text-subtle">
              You will be registered as the donor and the request moves to In
              Progress.
            </p>

            <div className="mt-4 space-y-4">
              <label className="block text-[13px] leading-4 font-medium text-ink">
                Donor name
                <input
                  type="text"
                  value={viewer.name}
                  readOnly
                  className="mt-1 h-10 w-full cursor-not-allowed rounded-md border border-line bg-paper px-3 text-sm text-ink"
                />
              </label>
              <label className="block text-[13px] leading-4 font-medium text-ink">
                Donor email
                <input
                  type="email"
                  value={viewer.email}
                  readOnly
                  className="mt-1 h-10 w-full cursor-not-allowed rounded-md border border-line bg-paper px-3 text-sm text-ink"
                />
              </label>
            </div>

            {actionError && (
              <p role="alert" className="mt-3 text-sm text-brand">
                {actionError}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDonateOpen(false)}
                className="h-9 rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDonation}
                disabled={submitting}
                className="h-9 rounded-md bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Confirming..." : "Confirm Donation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

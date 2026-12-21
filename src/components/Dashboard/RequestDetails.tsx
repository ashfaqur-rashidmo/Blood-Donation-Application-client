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
    <div className="max-w-[720px]">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl leading-8 font-bold text-ink">Request Details</h1>
        {backHref && (
          <Link
            href={backHref}
            className="inline-flex h-8 items-center rounded-md border border-line bg-white px-3 text-xs text-ink hover:bg-paper"
          >
            Back
          </Link>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {!error && !request && <p className="mt-4 text-sm text-subtle">Loading...</p>}

      {request && (
        <div className="mt-5 rounded-xl border border-line bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-lg font-semibold text-ink">{request.recipientName}</p>
            <div className="flex items-center gap-2">
              <span className="inline-flex rounded-full bg-[#FFEDEC] px-2 py-1 text-xs font-semibold text-brand">
                {request.bloodGroup}
              </span>
              <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[request.status] ?? statusStyles.pending}`}>
                {statusLabels[request.status] ?? request.status}
              </span>
            </div>
          </div>

          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            {[
              ["Location", `${request.recipientUpazila}, ${request.recipientDistrict}`],
              ["Hospital", request.hospitalName],
              ["Address", request.fullAddress],
              ["Date & time", `${formatDate(request.donationDate)} · ${formatTime(request.donationTime)}`],
              ["Requester", request.requester ? `${request.requester.name} (${request.requester.email})` : "—"],
              ["Donor", request.donor ? `${request.donor.name} (${request.donor.email})` : "Not assigned"],
              ["Message", request.requestMessage || "—"],
            ].map(([label, value]) => (
              <div key={label} className={label === "Message" ? "sm:col-span-2" : undefined}>
                <dt className="text-xs text-subtle">{label}</dt>
                <dd className="mt-0.5 text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          {canDonate && (
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              className="mt-5 inline-flex h-10 items-center rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Donate
            </button>
          )}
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

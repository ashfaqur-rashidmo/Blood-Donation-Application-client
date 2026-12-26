"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { toast } from "sonner";
import { formatDate, formatTime } from "@/lib/format";
import {
  ArrowLeft,
  Calendar,
  HandHeart,
  Hospital,
  Mail,
  MapPin,
  User,
  type LucideIcon,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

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

export type Viewer = {
  id: string;
  name: string;
  email: string;
  role: "donor" | "admin" | "volunteer";
};

// Small icon used by every info row.
function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-2.5">
      <Icon
        className="mt-0.5 h-4 w-4 shrink-0 text-subtle"
        aria-hidden="true"
      />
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
  const donateTriggerRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await apiFetch(`/donation-requests/${id}`, {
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
      const res = await apiFetch(`/donation-request/${id}/assign`, {
        method: "PATCH",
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

  // Volunteers coordinate requests and can also confirm a donation,
  // so every logged-in role may donate (except the requester).
  const canDonate =
    request?.status === "pending" && request.requester?.userId !== viewer.id;

  return (
    <Dialog.Root open={donateOpen} onOpenChange={setDonateOpen} disablePointerDismissal>
    <div className="mx-auto w-full max-w-[720px]">
      {backHref && (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs text-subtle transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
        <div className="mt-4 rounded-xl border border-line bg-card p-6">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-6 items-center rounded-full bg-[#FFEDEC] px-2.5 text-xs font-semibold text-brand">
                  {request.bloodGroup}
                </span>
                <h1 ref={headingRef} tabIndex={-1} className="text-xl leading-7 font-bold text-ink">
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
              <Dialog.Trigger
                ref={donateTriggerRef}
                type="button"
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                <HandHeart className="h-4 w-4" aria-hidden="true" />
                Donate Now
              </Dialog.Trigger>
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
                  icon={Hospital}
                />
                <InfoRow
                  label="Full Address"
                  value={request.fullAddress}
                  icon={MapPin}
                />
                <InfoRow
                  label="Donation Date &amp; Time"
                  value={`${formatDate(request.donationDate)} - ${formatTime(request.donationTime)}`}
                  icon={Calendar}
                />
                {request.donor && (
                  <InfoRow
                    label="Assigned Donor"
                    value={`${request.donor.name} (${request.donor.email})`}
                    icon={User}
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
                  icon={User}
                />
                <InfoRow
                  label="Requester Email"
                  value={request.requester?.email ?? "—"}
                  icon={Mail}
                />
                <InfoRow
                  label="District &amp; Upazila"
                  value={`${request.recipientDistrict} - ${request.recipientUpazila}`}
                  icon={MapPin}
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
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/40 transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none" />
          <Dialog.Popup
            initialFocus={cancelRef}
            finalFocus={() => donateTriggerRef.current ?? headingRef.current}
            className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-card p-6 shadow-xl transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"
          >
            <Dialog.Title className="text-base font-semibold text-ink">
              Confirm Donation
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-sm leading-5 text-subtle">
              You will be registered as the donor and the request moves to In
              Progress.
            </Dialog.Description>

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
              <Dialog.Close
                ref={cancelRef}
                type="button"
                className="h-9 rounded-md border border-line bg-card px-4 text-[13px] font-medium text-ink hover:bg-paper"
              >
                Cancel
              </Dialog.Close>
              <button
                type="button"
                onClick={confirmDonation}
                disabled={submitting}
                className="h-9 rounded-md bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Confirming..." : "Confirm Donation"}
              </button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
    </div>
    </Dialog.Root>
  );
}

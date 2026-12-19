"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const PAGE_SIZE = 5;

const tabs = [
  { label: "All", value: "" },
  { label: "Pending", value: "pending" },
  { label: "In Progress", value: "inprogress" },
  { label: "Done", value: "done" },
  { label: "Canceled", value: "canceled" },
];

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

type DonationRequest = {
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
  donor?: { name: string; email: string } | null;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// "14:30" -> "02:30 PM"
function formatTime(value: string) {
  if (!value) return "";
  const [hour, minute] = value.split(":").map(Number);
  if (Number.isNaN(hour)) return value;
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 || 12;
  return `${String(h).padStart(2, "0")}:${String(minute || 0).padStart(2, "0")} ${suffix}`;
}

// `all` = every request in the network (admin board), otherwise only `userId`'s requests.
export default function MyDonationRequestsTable({
  userId,
  all = false,
}: {
  userId: string;
  all?: boolean;
}) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState<DonationRequest | null>(null);
  const [viewTarget, setViewTarget] = useState<DonationRequest | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(PAGE_SIZE),
          userId,
        });
        if (status) params.set("status", status);

        // Admins see every request, donors only their own.
        const endpoint = all ? "/donation-requests" : "/donation-requests/mine";
        const res = await fetch(`${API_URL}${endpoint}?${params}`, {
          credentials: "include",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || "Failed to load requests");

        setRequests(body.data);
        setTotal(body.total);
        setTotalPages(body.totalPages);
        setError("");
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [status, page, refreshKey, all, userId]);

  function selectTab(value: string) {
    setLoading(true);
    setStatus(value);
    setPage(1);
  }

  function goToPage(next: number) {
    setLoading(true);
    setPage(Math.min(Math.max(1, next), totalPages));
  }

  async function updateStatus(id: string, nextStatus: "done" | "canceled") {
    setBusyId(id);
    try {
      const res = await fetch(`${API_URL}/donation-request/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: nextStatus }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Failed to update status");
      setRefreshKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget._id);
    try {
      const res = await fetch(`${API_URL}/donation-request/${deleteTarget._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Failed to delete request");
      setDeleteTarget(null);
      setRefreshKey((key) => key + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      {/* Filters + count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const active = status === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => selectTab(tab.value)}
                aria-pressed={active}
                className={`h-7 rounded-full px-3 text-xs transition-colors ${
                  active
                    ? "bg-brand font-semibold text-white"
                    : "border border-line bg-white text-ink hover:bg-paper"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-subtle">
          Showing {requests.length} of {total} requests
        </p>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {/* Table */}
      <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-white">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line text-xs font-semibold text-ink">
              <th className="px-4 py-3">Recipient</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Date &amp; Time</th>
              <th className="px-4 py-3">Blood</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Donor Info</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-subtle">
                  Loading...
                </td>
              </tr>
            ) : requests.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-subtle">
                  You have not created any donation requests yet.
                </td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request._id} className="border-b border-line last:border-0 align-top">
                  <td className="px-4 py-4 text-sm leading-5 font-medium text-ink">
                    {request.recipientName}
                  </td>
                  <td className="px-4 py-4 text-sm leading-5 text-subtle">
                    <p>{request.recipientUpazila},</p>
                    <p>{request.recipientDistrict}</p>
                  </td>
                  <td className="px-4 py-4 text-sm leading-5 text-subtle">
                    <p>{formatDate(request.donationDate)}</p>
                    <p>{formatTime(request.donationTime)}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-full bg-[#FFEDEC] px-2 py-1 text-xs font-semibold text-brand">
                      {request.bloodGroup}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[request.status] ?? statusStyles.pending}`}
                    >
                      {statusLabels[request.status] ?? request.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm leading-5 text-subtle">
                    {request.donor ? (
                      <>
                        <p className="text-ink">{request.donor.name} ·</p>
                        <p>{request.donor.email}</p>
                      </>
                    ) : (
                      <span>—</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {request.status === "inprogress" && (
                        <>
                          <button
                            type="button"
                            disabled={busyId === request._id}
                            onClick={() => updateStatus(request._id, "done")}
                            className="h-7 rounded-full bg-[#E8F5EE] px-3 text-xs font-semibold text-[#23865B] transition-colors hover:bg-[#D6EEE1] disabled:opacity-60"
                          >
                            Done
                          </button>
                          <button
                            type="button"
                            disabled={busyId === request._id}
                            onClick={() => updateStatus(request._id, "canceled")}
                            className="h-7 rounded-full bg-[#FFEDEC] px-3 text-xs font-semibold text-brand transition-colors hover:bg-[#FBDDDA] disabled:opacity-60"
                          >
                            Cancel
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => setViewTarget(request)}
                        aria-label={`View request for ${request.recipientName}`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-subtle transition-colors hover:bg-paper hover:text-ink"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        aria-label={`Edit request for ${request.recipientName}`}
                        title="Edit page coming later"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-subtle transition-colors hover:bg-paper hover:text-ink"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                          <path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(request)}
                        aria-label={`Delete request for ${request.recipientName}`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-brand transition-colors hover:bg-[#FFEDEC]"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                          <path d="M3 6h18" />
                          <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="h-8 rounded-md border border-line bg-white px-3 text-xs text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1)
            .filter((number) => Math.abs(number - page) <= 2)
            .map((number) => (
              <button
                key={number}
                type="button"
                onClick={() => goToPage(number)}
                aria-current={number === page ? "page" : undefined}
                className={`h-8 w-8 rounded-md text-xs transition-colors ${
                  number === page
                    ? "bg-brand font-semibold text-white"
                    : "border border-line bg-white text-ink hover:bg-paper"
                }`}
              >
                {number}
              </button>
            ))}
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
            className="h-8 rounded-md border border-line bg-white px-3 text-xs text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-5">
          <div role="dialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-[380px] rounded-xl bg-white p-6 shadow-xl">
            <h2 id="delete-title" className="text-base font-semibold text-ink">
              Delete donation request?
            </h2>
            <p className="mt-2 text-sm leading-5 text-subtle">
              The request for {deleteTarget.recipientName} will be permanently
              deleted. This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-9 rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink hover:bg-paper"
              >
                Keep it
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={busyId === deleteTarget._id}
                className="h-9 rounded-md bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
              >
                Delete request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Details */}
      {viewTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-5">
          <div role="dialog" aria-modal="true" aria-labelledby="view-title" className="w-full max-w-[460px] rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h2 id="view-title" className="text-base font-semibold text-ink">
                Request details
              </h2>
              <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[viewTarget.status] ?? statusStyles.pending}`}>
                {statusLabels[viewTarget.status] ?? viewTarget.status}
              </span>
            </div>

            <dl className="mt-4 space-y-2 text-sm">
              {[
                ["Recipient", viewTarget.recipientName],
                ["Location", `${viewTarget.recipientUpazila}, ${viewTarget.recipientDistrict}`],
                ["Hospital", viewTarget.hospitalName],
                ["Address", viewTarget.fullAddress],
                ["Blood group", viewTarget.bloodGroup],
                ["Date & time", `${formatDate(viewTarget.donationDate)} · ${formatTime(viewTarget.donationTime)}`],
                ["Donor", viewTarget.donor ? `${viewTarget.donor.name} (${viewTarget.donor.email})` : "Not assigned"],
                ["Message", viewTarget.requestMessage || "—"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="shrink-0 text-subtle">{label}</dt>
                  <dd className="text-right text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setViewTarget(null)}
                className="h-9 rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink hover:bg-paper"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

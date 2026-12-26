"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { Dialog } from "@base-ui/react/dialog";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";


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
// `canManage` = can edit/delete; volunteers only update the status.
// `recent` = compact 3-row version for the dashboard home (no filters, no pagination).
export default function MyDonationRequestsTable({
  userId,
  all = false,
  canManage = true,
  recent = false,
}: {
  userId: string;
  all?: boolean;
  canManage?: boolean;
  recent?: boolean;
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
  const [busyId, setBusyId] = useState<string | null>(null);
  const deleteTriggerRef = useRef<HTMLButtonElement | null>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const keepButtonRef = useRef<HTMLButtonElement>(null);
  const deleteCompletedRef = useRef(false);
  const resultControls = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const lastResult = useRef<{ query: string; data: string } | null>(null);
  const [resultRevision, setResultRevision] = useState(0);
  const playedRevision = useRef(0);

  useEffect(() => {
    if (resultRevision === playedRevision.current) return;
    playedRevision.current = resultRevision;
    if (reduceMotion) {
      resultControls.set({ opacity: 1 });
      return;
    }
    resultControls.set({ opacity: 0.85 });
    void resultControls.start({ opacity: 1, transition: { duration: 0.18, ease: "easeOut" } });
    return () => {
      resultControls.stop();
      resultControls.set({ opacity: 1 });
    };
  }, [resultRevision, reduceMotion, resultControls]);

  function finishResultTransition() {
    resultControls.stop();
    resultControls.set({ opacity: 1 });
  }

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(recent ? 3 : PAGE_SIZE),
          userId,
        });
        if (status) params.set("status", status);

        // Admins see every request, donors only their own.
        const endpoint = all ? "/donation-requests" : "/donation-requests/mine";
        const res = await apiFetch(`${endpoint}?${params}`, {
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || "Failed to load requests");

        const query = JSON.stringify([status, page, all, userId, recent]);
        const data = JSON.stringify(body.data);
        if (lastResult.current?.query !== query && lastResult.current?.data !== data) {
          setResultRevision((revision) => revision + 1);
        }
        lastResult.current = { query, data };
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
  }, [status, page, refreshKey, all, userId, recent]);

  function selectTab(value: string) {
    finishResultTransition();
    setLoading(true);
    setStatus(value);
    setPage(1);
  }

  function goToPage(next: number) {
    finishResultTransition();
    setLoading(true);
    setPage(Math.min(Math.max(1, next), totalPages));
  }

  async function updateStatus(id: string, nextStatus: "done" | "canceled") {
    finishResultTransition();
    setBusyId(id);
    try {
      const res = await apiFetch(`/donation-request/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Failed to update status");
      toast.success(
        nextStatus === "done"
          ? "Donation marked as done"
          : "Donation request canceled"
      );
      setRefreshKey((key) => key + 1);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    finishResultTransition();
    setBusyId(deleteTarget._id);
    try {
      const res = await apiFetch(`/donation-request/${deleteTarget._id}`, {
        method: "DELETE",
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Failed to delete request");
      toast.success("Donation request deleted");
      deleteCompletedRef.current = true;
      setDeleteTarget(null);
      setRefreshKey((key) => key + 1);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setBusyId(null);
    }
  }

  // The recent section on the dashboard home is hidden when there is nothing to show.
  if (recent && !loading && requests.length === 0 && !error) return null;

  return (
    <Dialog.Root
      open={deleteTarget !== null}
      onOpenChange={(open) => {
        if (!open) setDeleteTarget(null);
      }}
      triggerId={deleteTarget ? `delete-request-${deleteTarget._id}` : null}
      disablePointerDismissal
    >
    <div>
      {/* Filters + count (hidden in the compact recent view) */}
      {!recent && (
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
                    : "border border-line bg-card text-ink hover:bg-paper"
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
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {/* Table */}
      <div ref={tableRef} tabIndex={-1} role="region" aria-label="Donation requests table" className="mt-4 overflow-x-auto rounded-lg border border-line bg-card">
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
          <motion.tbody initial={false} animate={resultControls}>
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

                      <Link
                        href={`/dashboard/donation-requests/${request._id}`}
                        aria-label={`View request for ${request.recipientName}`}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-subtle transition-colors hover:bg-paper hover:text-ink"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>

                      {canManage && (
                        <>
                          <Link
                            href={`/dashboard/donation-requests/${request._id}/edit?from=${all ? "all" : "mine"}`}
                            aria-label={`Edit request for ${request.recipientName}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-subtle transition-colors hover:bg-paper hover:text-ink"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <Dialog.Trigger
                            id={`delete-request-${request._id}`}
                            type="button"
                            onClick={(event) => {
                              deleteTriggerRef.current = event.currentTarget;
                              deleteCompletedRef.current = false;
                              setDeleteTarget(request);
                            }}
                            aria-label={`Delete request for ${request.recipientName}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-brand transition-colors hover:bg-[#FFEDEC]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </Dialog.Trigger>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </motion.tbody>
        </table>
      </div>

      {recent && (
        <div className="mt-4">
          <Link
            href="/dashboard/my-donation-requests"
            className="inline-flex h-9 items-center rounded-md border border-line bg-card px-4 text-[13px] font-medium text-ink transition-colors hover:bg-paper"
          >
            View all my requests
          </Link>
        </div>
      )}

      {/* Pagination */}
      {!recent && totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page <= 1}
            className="h-8 rounded-md border border-line bg-card px-3 text-xs text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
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
                    : "border border-line bg-card text-ink hover:bg-paper"
                }`}
              >
                {number}
              </button>
            ))}
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= totalPages}
            className="h-8 rounded-md border border-line bg-card px-3 text-xs text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Delete confirmation */}
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/40 transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none" />
          <Dialog.Popup
            initialFocus={keepButtonRef}
            finalFocus={() =>
              !deleteCompletedRef.current && deleteTriggerRef.current?.isConnected
                ? deleteTriggerRef.current
                : tableRef.current
            }
            className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[380px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-card p-6 shadow-xl transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none"
          >
            <Dialog.Title className="text-base font-semibold text-ink">
              Delete donation request?
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-5 text-subtle">
              The request for {deleteTarget?.recipientName} will be permanently
              deleted. This cannot be undone.
            </Dialog.Description>
            <div className="mt-5 flex justify-end gap-3">
              <Dialog.Close
                ref={keepButtonRef}
                type="button"
                className="h-9 rounded-md border border-line bg-card px-4 text-[13px] font-medium text-ink hover:bg-paper"
              >
                Keep it
              </Dialog.Close>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={!deleteTarget || busyId === deleteTarget._id}
                className="h-9 rounded-md bg-brand px-4 text-[13px] font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
              >
                Delete request
              </button>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
    </div>
    </Dialog.Root>
  );
}

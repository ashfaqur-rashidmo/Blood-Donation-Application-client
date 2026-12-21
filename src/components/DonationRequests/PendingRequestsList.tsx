"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { districts } from "@/data/bd-locations";
import { API_URL, bloodGroups } from "@/lib/Extra-Data";
import { formatDate, formatTime } from "@/lib/format";

const PAGE_SIZE = 9;

type PendingRequest = {
  _id: string;
  recipientName: string;
  hospitalName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: string;
};

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none";

const labelClass = "mb-2 block text-xs leading-4 font-semibold text-ink";

const chevron = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-subtle"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function PendingRequestsList() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [page, setPage] = useState(1);
  const [requests, setRequests] = useState<PendingRequest[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Wait a moment after typing before searching.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const params = new URLSearchParams({
          status: "pending",
          page: String(page),
          limit: String(PAGE_SIZE),
        });
        if (debouncedSearch) params.set("search", debouncedSearch);
        if (bloodGroup) params.set("bloodGroup", bloodGroup);
        if (district) params.set("district", district);

        const res = await fetch(`${API_URL}/donation-requests?${params}`, {
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || "Failed to load requests");

        setRequests(body.data);
        setTotal(body.total);
        setTotalPages(body.totalPages);
        setError("");
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [debouncedSearch, bloodGroup, district, page]);

  function changeFilter(setter: (value: string) => void, value: string) {
    setLoading(true);
    setter(value);
    setPage(1);
  }

  const firstRow = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastRow = Math.min(page * PAGE_SIZE, total);

  return (
    <div>
      {/* Filters */}
      <div className="rounded-lg border border-line bg-white p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_220px_220px]">
          <label className="sm:col-span-2 lg:col-span-1">
            <span className={labelClass}>Search hospital or recipient</span>
            <span className="relative block">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setLoading(true);
                  setSearch(event.target.value);
                }}
                placeholder="Search Dhaka Medical, recipient name..."
                className={`${fieldClass} pl-9`}
              />
            </span>
          </label>

          <label>
            <span className={labelClass}>Blood Group</span>
            <span className="relative block">
              <select
                value={bloodGroup}
                onChange={(event) => changeFilter(setBloodGroup, event.target.value)}
                className={`${fieldClass} appearance-none pr-9`}
              >
                <option value="">All Blood Groups</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <label>
            <span className={labelClass}>District</span>
            <span className="relative block">
              <select
                value={district}
                onChange={(event) => changeFilter(setDistrict, event.target.value)}
                className={`${fieldClass} appearance-none pr-9`}
              >
                <option value="">All Districts</option>
                {Object.keys(districts).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {/* Cards */}
      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-[178px] animate-pulse rounded-lg border border-line bg-white"
            />
          ))}
        </div>
      ) : requests.length === 0 ? (
        <p className="mt-6 rounded-lg border border-line bg-white px-4 py-10 text-center text-sm text-subtle">
          No pending donation requests found.
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {requests.map((request) => (
            <li
              key={request._id}
              className="flex flex-col rounded-lg border border-line bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate text-[15px] leading-6 font-semibold text-ink">
                    {request.recipientName}
                  </h2>
                  <p className="truncate text-xs leading-5 text-subtle">
                    {request.hospitalName}
                  </p>
                </div>
                <span className="inline-flex shrink-0 rounded-full bg-[#FFEDEC] px-2 py-1 text-xs font-semibold text-brand">
                  {request.bloodGroup}
                </span>
              </div>

              <div className="mt-3 space-y-1 text-xs leading-5 text-subtle">
                <p className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {request.recipientUpazila}, {request.recipientDistrict}
                </p>
                <p className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 3" />
                  </svg>
                  {formatDate(request.donationDate)} · {formatTime(request.donationTime)}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex rounded-full bg-[#FDF3E1] px-2 py-1 text-xs font-semibold text-[#A66A0B]">
                  Pending
                </span>
                <Link
                  href={`/donation-requests/${request._id}`}
                  className="inline-flex h-8 items-center rounded-md bg-brand px-3 text-xs font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  View Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Count + pagination */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-subtle">
          Showing {firstRow}-{lastRow} of {total} pending requests
        </p>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setPage((current) => Math.max(1, current - 1));
              }}
              disabled={page <= 1}
              className="h-8 rounded-md px-3 text-xs text-ink transition-colors hover:bg-white disabled:cursor-not-allowed disabled:text-subtle"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1)
              .filter((number) => Math.abs(number - page) <= 2)
              .map((number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => {
                    setLoading(true);
                    setPage(number);
                  }}
                  aria-current={number === page ? "page" : undefined}
                  className={`h-8 w-8 rounded-md text-xs transition-colors ${
                    number === page
                      ? "bg-brand font-semibold text-white"
                      : "text-ink hover:bg-white"
                  }`}
                >
                  {number}
                </button>
              ))}

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setPage((current) => Math.min(totalPages, current + 1));
              }}
              disabled={page >= totalPages}
              className="h-8 rounded-md px-3 text-xs text-ink transition-colors hover:bg-white disabled:cursor-not-allowed disabled:text-subtle"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const PAGE_SIZE = 8;

const tabs = [
  { label: "All", value: "" },
  { label: "Active", value: "active" },
  { label: "Blocked", value: "blocked" },
];

const roleStyles: Record<string, string> = {
  donor: "bg-[#FFEDEC] text-brand",
  volunteer: "bg-[#E8EFFC] text-[#2F6BD8]",
  admin: "bg-ink text-white",
};

const roleLabels: Record<string, string> = {
  donor: "Donor",
  volunteer: "Volunteer",
  admin: "Admin",
};

type UserRow = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  status: "active" | "blocked";
};

export default function AllUsersTable() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(PAGE_SIZE),
        });
        if (status) params.set("status", status);

        const res = await fetch(`${API_URL}/users?${params}`, {
          credentials: "include",
          signal: controller.signal,
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || "Failed to load users");

        setUsers(body.data);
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
  }, [status, page, refreshKey]);

  function selectTab(value: string) {
    setLoading(true);
    setStatus(value);
    setPage(1);
  }

  function goToPage(next: number) {
    setLoading(true);
    setPage(Math.min(Math.max(1, next), totalPages));
  }

  async function updateUser(id: string, path: "status" | "role", body: object) {
    setBusyId(id);
    setOpenMenuId(null);
    try {
      const res = await fetch(`${API_URL}/users/${id}/${path}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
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
          Showing {users.length} of {total} users
        </p>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {/* Table */}
      <div className="mt-4 overflow-x-auto rounded-lg border border-line bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line text-xs font-semibold text-ink">
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-sm text-subtle">
                  Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-sm text-subtle">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={user.image}
                          alt={user.name}
                          className="h-9 w-9 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">
                          {user.name}
                        </p>
                        <p className="truncate text-xs text-subtle">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${roleStyles[user.role] ?? roleStyles.donor}`}
                    >
                      {roleLabels[user.role] ?? user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                        user.status === "blocked"
                          ? "bg-[#FFEDEC] text-brand"
                          : "bg-[#E8F5EE] text-[#23865B]"
                      }`}
                    >
                      {user.status === "blocked" ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((id) => (id === user.id ? null : user.id))
                        }
                        aria-label={`Actions for ${user.name}`}
                        aria-expanded={openMenuId === user.id}
                        disabled={busyId === user.id}
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-subtle transition-colors hover:bg-paper hover:text-ink disabled:opacity-50"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-4 w-4"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="5" r="1.6" />
                          <circle cx="12" cy="12" r="1.6" />
                          <circle cx="12" cy="19" r="1.6" />
                        </svg>
                      </button>

                      {openMenuId === user.id && (
                        <>
                          {/* click outside closes the menu */}
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setOpenMenuId(null)}
                            aria-hidden="true"
                          />
                          <div className="absolute top-full right-0 z-20 mt-1 w-44 rounded-md border border-line bg-white p-1 shadow-[0_8px_20px_rgba(36,37,43,0.12)]">
                            {user.status === "active" ? (
                              <button
                                type="button"
                                onClick={() => updateUser(user.id, "status", { status: "blocked" })}
                                className="flex w-full items-center rounded px-2.5 py-1.5 text-left text-[13px] text-ink hover:bg-paper"
                              >
                                Block user
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => updateUser(user.id, "status", { status: "active" })}
                                className="flex w-full items-center rounded px-2.5 py-1.5 text-left text-[13px] text-ink hover:bg-paper"
                              >
                                Unblock user
                              </button>
                            )}

                            {user.role === "donor" && (
                              <button
                                type="button"
                                onClick={() => updateUser(user.id, "role", { role: "volunteer" })}
                                className="flex w-full items-center rounded px-2.5 py-1.5 text-left text-[13px] text-ink hover:bg-paper"
                              >
                                Make volunteer
                              </button>
                            )}

                            {user.role !== "admin" && (
                              <button
                                type="button"
                                onClick={() => updateUser(user.id, "role", { role: "admin" })}
                                className="flex w-full items-center rounded px-2.5 py-1.5 text-left text-[13px] text-ink hover:bg-paper"
                              >
                                Make admin
                              </button>
                            )}
                          </div>
                        </>
                      )}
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
    </div>
  );
}

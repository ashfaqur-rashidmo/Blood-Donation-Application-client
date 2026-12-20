"use client";

import { useState } from "react";
import { districts } from "@/data/bd-locations";
import { API_URL, bloodGroups } from "@/lib/Extra-Data";

type Donor = {
  id: string;
  name: string;
  image: string | null;
  bloodGroup: string | null;
  district: string | null;
  upazila: string | null;
};

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none";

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

export default function DonorSearch() {
  const [district, setDistrict] = useState("");
  // null = not searched yet, so nothing is shown below the form.
  const [donors, setDonors] = useState<Donor[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const params = new URLSearchParams();
    const bloodGroup = String(form.get("bloodGroup") || "");
    const upazila = String(form.get("upazila") || "");
    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (district) params.set("district", district);
    if (upazila) params.set("upazila", upazila);

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/donors?${params}`);
      const body = await res.json();
      if (!res.ok) throw new Error(body.message || "Search failed");
      setDonors(body);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setDonors([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Search form */}
      <form
        onSubmit={handleSearch}
        className="rounded-xl border border-line bg-white p-5 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-xs leading-4 font-semibold text-ink">
            Blood Group
            <span className="relative mt-2 block">
              <select name="bloodGroup" defaultValue="" className={`${fieldClass} appearance-none pr-9`}>
                <option value="">Any blood group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <label className="block text-xs leading-4 font-semibold text-ink">
            District
            <span className="relative mt-2 block">
              <select
                name="district"
                value={district}
                onChange={(event) => setDistrict(event.target.value)}
                className={`${fieldClass} appearance-none pr-9`}
              >
                <option value="">Any district</option>
                {Object.keys(districts).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <label className="block text-xs leading-4 font-semibold text-ink">
            Upazila
            <span className="relative mt-2 block">
              <select
                name="upazila"
                defaultValue=""
                disabled={!district}
                className={`${fieldClass} appearance-none pr-9 disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <option value="">Any upazila</option>
                {(districts[district] ?? []).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
              {chevron}
            </span>
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              {loading ? "Searching..." : "Search Donors"}
            </button>
          </div>
        </div>
      </form>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      {/* Results - only after a search */}
      {donors === null ? (
        <p className="mt-8 text-sm text-subtle">
          Choose a blood group, district or upazila and press Search to find donors.
        </p>
      ) : donors.length === 0 ? (
        <p className="mt-8 text-sm text-subtle">No donors found for this search.</p>
      ) : (
        <>
          <p className="mt-8 text-xs text-subtle">
            {donors.length} donor{donors.length === 1 ? "" : "s"} found
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {donors.map((donor) => (
              <li
                key={donor.id}
                className="flex items-center gap-3 rounded-xl border border-line bg-white p-4"
              >
                {donor.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={donor.image}
                    alt={donor.name}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {donor.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {donor.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-subtle">
                    {donor.bloodGroup && (
                      <span className="inline-flex rounded-full bg-[#FFEDEC] px-2 py-0.5 font-semibold text-brand">
                        {donor.bloodGroup}
                      </span>
                    )}
                    {[donor.upazila, donor.district].filter(Boolean).join(", ") || "Location not set"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { districts } from "@/data/bd-locations";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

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

type Props = {
  requesterName: string;
  requesterEmail: string;
};

export default function CreateDonationRequestForm({
  requesterName,
  requesterEmail,
}: Props) {
  const router = useRouter();
  const [district, setDistrict] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const body = {
      recipientName: form.get("recipientName"),
      recipientDistrict: form.get("recipientDistrict"),
      recipientUpazila: form.get("recipientUpazila"),
      hospitalName: form.get("hospitalName"),
      fullAddress: form.get("fullAddress"),
      bloodGroup: form.get("bloodGroup"),
      donationDate: form.get("donationDate"),
      donationTime: form.get("donationTime"),
      requestMessage: form.get("requestMessage"),
    };

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_URL}/donation-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // sends the Better Auth session cookie
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not create the donation request");
      }

      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[820px] rounded-xl border border-line bg-white p-6 sm:p-8"
      noValidate
    >
      {/* Requester information */}
      <h2 className="text-[15px] leading-6 font-semibold text-ink">
        Requester Information
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label>
          <span className={labelClass}>Requester Name</span>
          <input
            type="text"
            value={requesterName}
            readOnly
            className={`${fieldClass} cursor-not-allowed`}
          />
        </label>
        <label>
          <span className={labelClass}>Requester Email</span>
          <input
            type="email"
            value={requesterEmail}
            readOnly
            className={`${fieldClass} cursor-not-allowed`}
          />
        </label>
      </div>

      <div className="my-6 border-t border-line" />

      {/* Recipient information */}
      <h2 className="text-[15px] leading-6 font-semibold text-ink">
        Recipient Information
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={labelClass}>Recipient Name</span>
          <input
            type="text"
            name="recipientName"
            placeholder="e.g., Amina Begum"
            required
            className={fieldClass}
          />
        </label>

        <label>
          <span className={labelClass}>Recipient District</span>
          <span className="relative block">
            <select
              name="recipientDistrict"
              value={district}
              onChange={(event) => setDistrict(event.target.value)}
              required
              className={`${fieldClass} appearance-none pr-9`}
            >
              <option value="" disabled>
                Select district
              </option>
              {Object.keys(districts).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {chevron}
          </span>
        </label>

        <label>
          <span className={labelClass}>Recipient Upazila</span>
          <span className="relative block">
            <select
              name="recipientUpazila"
              defaultValue=""
              disabled={!district}
              required
              className={`${fieldClass} appearance-none pr-9 disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <option value="" disabled>
                Select upazila
              </option>
              {(districts[district] ?? []).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {chevron}
          </span>
        </label>

        <label>
          <span className={labelClass}>Hospital Name</span>
          <input
            type="text"
            name="hospitalName"
            placeholder="Dhaka Medical College Hospital"
            required
            className={fieldClass}
          />
        </label>

        <label>
          <span className={labelClass}>Full Address Line</span>
          <input
            type="text"
            name="fullAddress"
            placeholder="Zahir Raihan Rd, Dhaka"
            required
            className={fieldClass}
          />
        </label>
      </div>

      <div className="my-6 border-t border-line" />

      {/* Donation information */}
      <h2 className="text-[15px] leading-6 font-semibold text-ink">
        Donation Information
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label>
          <span className={labelClass}>Blood Group</span>
          <span className="relative block">
            <select
              name="bloodGroup"
              defaultValue=""
              required
              className={`${fieldClass} appearance-none pr-9`}
            >
              <option value="" disabled>
                Select blood group
              </option>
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
          <span className={labelClass}>Donation Date</span>
          <input
            type="date"
            name="donationDate"
            required
            className={fieldClass}
          />
        </label>

        <label>
          <span className={labelClass}>Donation Time</span>
          <input
            type="time"
            name="donationTime"
            required
            className={fieldClass}
          />
        </label>

        <label className="sm:col-span-3">
          <span className={labelClass}>Request Message</span>
          <textarea
            name="requestMessage"
            placeholder="Explain why the patient needs blood and any ward/unit instructions..."
            className="h-[96px] w-full rounded-md border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {error}
        </p>
      )}

      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="inline-flex h-9 items-center rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink transition-colors hover:bg-paper"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-9 items-center rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Submit Donation Request"}
        </button>
      </div>
    </form>
  );
}

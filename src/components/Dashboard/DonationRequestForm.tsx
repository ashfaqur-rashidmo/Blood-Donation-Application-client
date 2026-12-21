"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { districts } from "@/data/bd-locations";
import { API_URL, bloodGroups } from "@/lib/Extra-Data";
import { toast } from "sonner";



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

export type EditableRequest = {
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
};

type Props = {
  requesterName: string;
  requesterEmail: string;
  // When a request is passed the form edits it instead of creating a new one.
  request?: EditableRequest;
  // Where to go after saving / cancelling an edit (admin board or donor list).
  redirectTo?: string;
};

export default function CreateDonationRequestForm({
  requesterName,
  requesterEmail,
  request,
  redirectTo = "/dashboard/my-donation-requests",
}: Props) {
  const router = useRouter();
  const isEdit = Boolean(request);
  const [district, setDistrict] = useState(request?.recipientDistrict ?? "");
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
      const res = await fetch(
        isEdit
          ? `${API_URL}/donation-request/${request!._id}`
          : `${API_URL}/donation-request`,
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include", // sends the Better Auth session cookie
          body: JSON.stringify(body),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.message ||
            (isEdit
              ? "Could not update the donation request"
              : "Could not create the donation request")
        );
      }

      toast.success(
        isEdit
          ? "Donation request updated successfully"
          : "Donation request created successfully"
      );
      router.push(isEdit ? redirectTo : "/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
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
            defaultValue={request?.recipientName}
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
              defaultValue={request?.recipientUpazila ?? ""}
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
            defaultValue={request?.hospitalName}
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
            defaultValue={request?.fullAddress}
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
              defaultValue={request?.bloodGroup ?? ""}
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
            defaultValue={request?.donationDate?.slice(0, 10)}
            required
            className={fieldClass}
          />
        </label>

        <label>
          <span className={labelClass}>Donation Time</span>
          <input
            type="time"
            name="donationTime"
            defaultValue={request?.donationTime}
            required
            className={fieldClass}
          />
        </label>

        <label className="sm:col-span-3">
          <span className={labelClass}>Request Message</span>
          <textarea
            name="requestMessage"
            placeholder="Explain why the patient needs blood and any ward/unit instructions..."
            defaultValue={request?.requestMessage}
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
          onClick={() =>
            router.push(isEdit ? redirectTo : "/dashboard")
          }
          className="inline-flex h-9 items-center rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink transition-colors hover:bg-paper"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-9 items-center rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? isEdit
              ? "Updating..."
              : "Submitting..."
            : isEdit
              ? "Update Donation Request"
              : "Submit Donation Request"}
        </button>
      </div>
    </form>
  );
}

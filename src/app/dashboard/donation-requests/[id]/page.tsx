"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { API_URL } from "@/lib/Extra-Data";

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

type RequestDetails = {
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
  requester?: { name: string; email: string };
  donor?: { name: string; email: string } | null;
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatTime(value: string) {
  if (!value) return "";
  const [hour, minute] = value.split(":").map(Number);
  const suffix = hour >= 12 ? "PM" : "AM";
  return `${String(hour % 12 || 12).padStart(2, "0")}:${String(minute || 0).padStart(2, "0")} ${suffix}`;
}

export default function DonationRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [request, setRequest] = useState<RequestDetails | null>(null);
  const [error, setError] = useState("");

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

  return (
    <section className="max-w-[720px]">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl leading-8 font-bold text-ink">Request Details</h1>
        <Link
          href="/dashboard/my-donation-requests"
          className="inline-flex h-8 items-center rounded-md border border-line bg-white px-3 text-xs text-ink hover:bg-paper"
        >
          Back
        </Link>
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
        </div>
      )}
    </section>
  );
}

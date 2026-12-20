"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/Extra-Data";
import CreateDonationRequestForm, {
  type EditableRequest,
} from "@/components/Dashboard/DonationRequestForm";

type LoadedRequest = EditableRequest & {
  requester?: { name: string; email: string };
};

export default function EditRequestLoader({
  id,
  redirectTo,
}: {
  id: string;
  redirectTo: string;
}) {
  const [request, setRequest] = useState<LoadedRequest | null>(null);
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
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">Edit Donation Request</h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        Update the details and click Update Donation Request.
      </p>

      {error && (
        <p role="alert" className="text-sm text-brand">
          {error}
        </p>
      )}

      {!error && !request && <p className="text-sm text-subtle">Loading...</p>}

      {request && (
        <CreateDonationRequestForm
          requesterName={request.requester?.name ?? ""}
          requesterEmail={request.requester?.email ?? ""}
          request={request}
          redirectTo={redirectTo}
        />
      )}
    </section>
  );
}

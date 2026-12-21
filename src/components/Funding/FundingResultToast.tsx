"use client";

import { useEffect } from "react";
import { toast } from "sonner";

// Shows the payment result as a toast once when the page loads.
export default function FundingResultToast({
  ok,
  message,
}: {
  ok: boolean;
  message: string;
}) {
  useEffect(() => {
    if (ok) toast.success(message);
    else toast.error(message);
  }, [ok, message]);

  return null;
}

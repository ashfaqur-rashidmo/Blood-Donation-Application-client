import Link from "next/link";
import { getServerToken, requireAuth } from "@/lib/session";
import { stripe } from "@/lib/stripe";
import { API_URL } from "@/lib/Extra-Data";
import { CircleAlert, CircleCheck } from "lucide-react";
import FundingResultToast from "@/components/Funding/FundingResultToast";

const FundingSuccessPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) => {
  await requireAuth(); // private page
  const { session_id } = await searchParams;

  let ok = false;
  let message = "We could not find this payment.";

  if (session_id) {
    try {
      // Always check the payment with Stripe - never trust the URL alone.
      const checkout = await stripe.checkout.sessions.retrieve(session_id);

      if (checkout.payment_status === "paid") {
        // Send the JWT so the API knows who funded.
        const token = await getServerToken();

        const res = await fetch(`${API_URL}/fundings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount: (checkout.amount_total ?? 0) / 100,
            currency: checkout.currency,
            stripeSessionId: checkout.id,
          }),
        });

        if (res.ok) {
          ok = true;
          message = "Thank you! Your contribution helps keep BloodLink running.";
        } else {
          message = "The payment was received but could not be saved. Please contact support.";
        }
      } else {
        message = "This payment has not been completed.";
      }
    } catch {
      message = "We could not verify this payment with Stripe.";
    }
  }

  return (
    <section className="w-full py-20">
      <FundingResultToast ok={ok} message={message} />
      <div className="mx-auto w-full max-w-[520px] px-5 text-center">
        <span
          className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
            ok ? "bg-[#E8F5EE] text-[#23865B]" : "bg-[#FFEDEC] text-brand"
          }`}
        >
          {ok ? (
            <CircleCheck className="h-7 w-7" aria-hidden="true" />
          ) : (
            <CircleAlert className="h-7 w-7" aria-hidden="true" />
          )}
        </span>

        <h1 className="mt-5 text-2xl leading-8 font-bold text-ink">
          {ok ? "Payment successful" : "Payment not completed"}
        </h1>
        <p className="mt-2 text-sm leading-5 text-subtle">{message}</p>

        <Link
          href="/funding"
          className="mt-6 inline-flex h-10 items-center rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Back to Funding
        </Link>
      </div>
    </section>
  );
};

export default FundingSuccessPage;

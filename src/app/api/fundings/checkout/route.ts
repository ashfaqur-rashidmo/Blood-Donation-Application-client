import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { stripe } from "@/lib/stripe";

const MIN_AMOUNT = 100;
const MAX_AMOUNT = 100000;

// Creates a Stripe Checkout session for a funding and returns its URL.
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const amount = Number(body?.amount);

  if (!Number.isFinite(amount) || amount < MIN_AMOUNT || amount > MAX_AMOUNT) {
    return NextResponse.json(
      { message: `Amount must be between ৳${MIN_AMOUNT} and ৳${MAX_AMOUNT}` },
      { status: 400 },
    );
  }

  const origin = new URL(request.url).origin;

  const checkout = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: session.user.email,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "bdt",
          unit_amount: Math.round(amount * 100), // cents
          product_data: { name: "BloodLink donation" },
        },
      },
    ],
    metadata: { userId: session.user.id },
    success_url: `${origin}/funding/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/funding?canceled=1`,
  });

  return NextResponse.json({ url: checkout.url });
}

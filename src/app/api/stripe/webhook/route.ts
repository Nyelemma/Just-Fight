import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { recordMember } from "@/lib/members";
import { getStripe } from "@/lib/stripe";

function formatAmount(amount: number | null, currency: string | null) {
  if (amount == null) return "";
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: (currency ?? "gbp").toUpperCase() }).format(
    amount / 100,
  );
}

function idOf(value: string | { id: string } | null) {
  if (!value) return "";
  return typeof value === "string" ? value : value.id;
}

/**
 * Stripe → Just Fight member record.
 * Listens for `checkout.session.completed` on sessions created by /api/join and
 * records the paid member (Google Sheet row + email to the gym).
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ error: "Stripe webhook not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature." }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret);
  } catch (error) {
    console.error("[stripe] bad signature", error);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") return NextResponse.json({ received: true });

  const session = event.data.object as Stripe.Checkout.Session;
  const meta = session.metadata ?? {};
  if (meta.source !== "website-join") return NextResponse.json({ received: true, skipped: true });

  try {
    await recordMember({
      status: "Paid",
      plan: meta.plan ?? "Membership",
      memberName: meta.memberName ?? session.customer_details?.name ?? "",
      email: meta.email ?? session.customer_details?.email ?? "",
      phone: meta.phone ?? session.customer_details?.phone ?? "",
      dateOfBirth: meta.dateOfBirth ?? "",
      childName: meta.childName,
      childDateOfBirth: meta.childDateOfBirth,
      emergencyName: meta.emergencyName ?? "",
      emergencyPhone: meta.emergencyPhone ?? "",
      medical: meta.medical,
      amount: `${formatAmount(session.amount_total, session.currency)}${session.mode === "subscription" ? "/month" : ""}`,
      stripeCustomer: idOf(session.customer),
      stripeSubscription: idOf(session.subscription),
      stripeSession: session.id,
    });
  } catch (error) {
    // A 500 makes Stripe retry the event later.
    console.error("[stripe] could not record member", error);
    return NextResponse.json({ error: "Could not record member." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

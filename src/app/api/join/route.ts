import { NextResponse } from "next/server";

import { membershipPlans } from "@/data/pricing";
import { createSupabaseCheckout } from "@/lib/checkout";
import { memberFields, recordMember } from "@/lib/members";
import { getStripe } from "@/lib/stripe";

type JoinBody = Partial<Record<(typeof memberFields)[number] | "planId", string>>;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Membership sign-up: takes the member's details, then sends them to Stripe Checkout.
 *
 * With STRIPE_SECRET_KEY set, the site creates the Checkout session itself and stores
 * the details on it; /api/stripe/webhook records the member once payment succeeds.
 * Without it, the details are recorded straight away (marked "payment not confirmed")
 * and checkout falls back to Just Fight's existing Supabase checkout function.
 */
export async function POST(request: Request) {
  let body: JoinBody;
  try {
    body = (await request.json()) as JoinBody;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const plan = membershipPlans.find((p) => p.id === body.planId);
  if (!plan) return NextResponse.json({ error: "Please choose a membership." }, { status: 400 });

  const details = {
    memberName: clean(body.memberName),
    email: clean(body.email),
    phone: clean(body.phone, 40),
    dateOfBirth: clean(body.dateOfBirth, 20),
    childName: clean(body.childName),
    childDateOfBirth: clean(body.childDateOfBirth, 20),
    emergencyName: clean(body.emergencyName),
    emergencyPhone: clean(body.emergencyPhone, 40),
    medical: clean(body.medical, 480),
  };

  const missing = (
    [
      ["memberName", "Name"],
      ["email", "Email"],
      ["phone", "Phone"],
      ["dateOfBirth", "Date of birth"],
      ["emergencyName", "Emergency contact name"],
      ["emergencyPhone", "Emergency contact phone"],
      ...(plan.id === "kids"
        ? ([
            ["childName", "Child's name"],
            ["childDateOfBirth", "Child's date of birth"],
          ] as const)
        : []),
    ] as const
  ).find(([key]) => !details[key]);
  if (missing) return NextResponse.json({ error: `${missing[1]} is required.` }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const origin = new URL(request.url).origin;
  const stripe = getStripe();

  try {
    if (stripe) {
      const metadata: Record<string, string> = { source: "website-join", planId: plan.id, plan: plan.name };
      for (const key of memberFields) if (details[key]) metadata[key] = details[key];

      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: plan.priceId, quantity: 1 }],
        customer_email: details.email,
        metadata,
        subscription_data: { metadata },
        success_url: `${origin}/welcome?plan=${plan.id}`,
        cancel_url: `${origin}/memberships`,
      });
      if (!session.url) throw new Error("Checkout failed.");
      return NextResponse.json({ url: session.url });
    }

    await recordMember({
      status: "Checkout started — payment not confirmed",
      plan: `${plan.name} (${plan.price}${plan.period ?? ""})`,
      ...details,
    }).catch((error) => console.error("[join] could not record member", error));

    const url = await createSupabaseCheckout(plan.priceId, plan.mode);
    return NextResponse.json({ url });
  } catch (error) {
    console.error("[join] checkout error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Checkout failed." },
      { status: 500 },
    );
  }
}

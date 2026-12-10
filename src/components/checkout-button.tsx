"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { createSupabaseCheckout } from "@/lib/checkout";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_4px_20px_rgba(220,38,38,0.28)] hover:bg-primary/85",
  gold: "border-2 border-gold bg-transparent text-gold hover:bg-gold/10",
  quiet: "border border-gold/25 bg-transparent text-foreground hover:border-gold hover:text-gold",
};

export const checkoutButtonClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-sm px-7 font-heading text-sm font-bold uppercase tracking-[0.18em] transition-all duration-200 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-70";

export type CheckoutVariant = keyof typeof variants;

export function checkoutVariantClass(variant: CheckoutVariant) {
  return variants[variant];
}

/** One-off purchases (day pass, sauna, PT) go straight to Stripe Checkout. */
export function CheckoutButton({
  priceId,
  mode,
  children,
  variant = "primary",
  className,
}: {
  priceId: string;
  mode: "subscription" | "payment";
  children: React.ReactNode;
  variant?: CheckoutVariant;
  className?: string;
}) {
  const [pending, setPending] = useState(false);

  async function handleClick() {
    if (pending) return;
    setPending(true);
    try {
      window.location.href = await createSupabaseCheckout(priceId, mode);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed.");
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className={cn(checkoutButtonClass, variants[variant], className)}
    >
      {pending ? <Loader2 className="size-4 animate-spin" /> : null}
      {pending ? "Redirecting..." : children}
    </button>
  );
}

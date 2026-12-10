"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { checkoutButtonClass, checkoutVariantClass, type CheckoutVariant } from "@/components/checkout-button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { MembershipPlan } from "@/data/pricing";
import { cn } from "@/lib/utils";

const fieldClass = "h-11 rounded-sm border-gold/20 bg-black/40 text-base md:text-sm";

function Field({
  id,
  label,
  type = "text",
  required = true,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={`join-${id}`}>
        {label}
        {required ? " *" : ""}
      </Label>
      <Input
        id={`join-${id}`}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={fieldClass}
      />
    </div>
  );
}

/** "Join" button for a membership: collects the member's details, then goes to Stripe Checkout. */
export function JoinDialog({
  plan,
  variant = "primary",
  className,
}: {
  plan: MembershipPlan;
  variant?: CheckoutVariant;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const kids = plan.id === "kids";

  async function handleSubmit(formData: FormData) {
    setPending(true);
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id, ...Object.fromEntries(formData) }),
      });
      const data = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!response.ok || !data?.url) throw new Error(data?.error || "Checkout failed.");
      window.location.href = data.url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout failed.");
      setPending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
      <DialogTrigger asChild>
        <button type="button" className={cn(checkoutButtonClass, checkoutVariantClass(variant), className)}>
          {plan.cta}
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-lg border-gold/20 bg-[#120e0a] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl uppercase tracking-[0.12em]">{plan.name}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {plan.price}
            {plan.period} · No joining fee · No contract. Add your details, then pay securely with Stripe.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="grid gap-4">
          {kids ? (
            <>
              <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">Child</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="childName" label="Child's full name" />
                <Field id="childDateOfBirth" label="Child's date of birth" type="date" />
              </div>
              <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">Parent / guardian</p>
            </>
          ) : null}
          <Field id="memberName" label="Full name" autoComplete="name" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="email" label="Email" type="email" autoComplete="email" />
            <Field id="phone" label="Phone" type="tel" autoComplete="tel" />
          </div>
          <Field id="dateOfBirth" label="Your date of birth" type="date" autoComplete="bday" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="emergencyName" label="Emergency contact name" />
            <Field id="emergencyPhone" label="Emergency contact phone" type="tel" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="join-medical">Medical conditions or injuries we should know about</Label>
            <Textarea
              id="join-medical"
              name="medical"
              rows={2}
              maxLength={480}
              className="rounded-sm border-gold/20 bg-black/40"
            />
          </div>
          {kids ? (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Children also need a signed waiver and proof of age before their first class — you can do this on
              the Register your child page after paying.
            </p>
          ) : null}
          <Button
            type="submit"
            disabled={pending}
            className="h-12 rounded-sm font-heading text-sm font-bold uppercase tracking-[0.18em]"
          >
            {pending ? <Loader2 className="size-4 animate-spin" /> : null}
            {pending ? "Redirecting to payment..." : "Continue to payment"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

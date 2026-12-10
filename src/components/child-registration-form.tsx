"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { submitChildRegistration } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fieldClass = "h-11 rounded-sm border-gold/20 bg-black/40";
const legendClass = "font-heading text-lg uppercase tracking-[0.12em] text-gold";
const fieldsetClass = "metal-card space-y-4 rounded-sm p-6";

function Field({
  id,
  label,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {required ? " *" : ""}
      </Label>
      <Input id={id} name={id} type={type} required={required} className={fieldClass} />
    </div>
  );
}

export function ChildRegistrationForm() {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [agreed, setAgreed] = useState(false);

  async function handleSubmit(formData: FormData) {
    if (!agreed) {
      toast.error("You must agree to the waiver.");
      return;
    }
    formData.set("waiver", "on");
    setPending(true);
    const result = await submitChildRegistration(formData);
    setPending(false);
    if (result.ok) {
      setDone(true);
      toast.success(result.message);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      toast.error(result.message);
    }
  }

  if (done) {
    return (
      <div className="metal-card rounded-sm p-10 text-center">
        <p className="font-heading text-2xl uppercase tracking-[0.12em]">Registration received</p>
        <p className="mt-4 text-muted-foreground">
          We&apos;ll review the details and get back to you before your child&apos;s first class.
        </p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-10">
      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>1. Child details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="childFirstName" label="First name" required />
          <Field id="childLastName" label="Last name" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="childDob">Date of birth *</Label>
            <Input id="childDob" name="childDob" type="date" required className={fieldClass} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="childPhoto">Photo of child *</Label>
            <Input id="childPhoto" name="childPhoto" type="file" accept="image/*" required className={fieldClass} />
          </div>
        </div>
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>2. Parent / guardian</legend>
        <Field id="parentName" label="Full name" required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="parentEmail" label="Email" type="email" required />
          <Field id="parentPhone" label="Phone" type="tel" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="parentRelationship">Relationship to child *</Label>
          <select
            id="parentRelationship"
            name="parentRelationship"
            required
            defaultValue=""
            className="h-11 rounded-sm border border-gold/20 bg-black/40 px-3 text-sm"
          >
            <option value="" disabled>
              Select...
            </option>
            <option value="Parent">Parent</option>
            <option value="Guardian">Guardian</option>
            <option value="Carer">Carer</option>
          </select>
        </div>
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>3. Emergency contact</legend>
        <p className="text-sm text-muted-foreground">If different from above</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="emergencyName" label="Name" />
          <Field id="emergencyPhone" label="Phone" type="tel" />
        </div>
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>4. Medical information</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="medical">Medical conditions</Label>
            <Textarea id="medical" name="medical" rows={3} className="rounded-sm border-gold/20 bg-black/40" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="allergies">Allergies</Label>
            <Textarea id="allergies" name="allergies" rows={3} className="rounded-sm border-gold/20 bg-black/40" />
          </div>
        </div>
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>5. Proof of age</legend>
        <div className="grid gap-2">
          <Label htmlFor="proofOfAge">
            Birth certificate, passport, or official document showing date of birth *
          </Label>
          <Input
            id="proofOfAge"
            name="proofOfAge"
            type="file"
            accept="image/*,application/pdf"
            required
            className={fieldClass}
          />
        </div>
      </fieldset>

      <fieldset className={fieldsetClass}>
        <legend className={legendClass}>6. Waiver</legend>
        <p className="text-sm leading-relaxed text-muted-foreground">
          I confirm that my child is of the stated age and fit to participate in combat sports training at Just
          Fight Ltd. I understand the risks involved and give consent for my child to train. I agree to the gym
          rules and understand that discipline is expected at all times. I confirm all information provided is
          accurate.
        </p>
        <div className="flex items-start gap-3">
          <Checkbox id="waiver" checked={agreed} onCheckedChange={(value) => setAgreed(value === true)} />
          <Label htmlFor="waiver" className="leading-relaxed">
            I have read and agree to the above waiver
          </Label>
        </div>
        <Field id="signature" label="Type your full name as your digital signature" required />
      </fieldset>

      <Button
        type="submit"
        disabled={pending}
        className="h-12 w-full rounded-sm font-heading text-sm font-bold uppercase tracking-[0.18em]"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : null}
        {pending ? "Submitting..." : "Register child"}
      </Button>
    </form>
  );
}

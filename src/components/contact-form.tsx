"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { submitContact } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fieldClass = "h-11 rounded-sm border-gold/20 bg-black/40";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setSent(null);
    const result = await submitContact(formData);
    setPending(false);
    if (result.ok) {
      setSent(result.message);
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  }

  if (sent) {
    return (
      <div className="metal-card rounded-sm p-8 text-center">
        <p className="font-heading text-xl uppercase tracking-[0.12em]">Message sent</p>
        <p className="mt-3 text-muted-foreground">{sent}</p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required autoComplete="name" className={fieldClass} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={1000}
          placeholder="How can we help?"
          className="rounded-sm border-gold/20 bg-black/40"
        />
      </div>
      <Button
        type="submit"
        disabled={pending}
        className="h-12 rounded-sm font-heading text-sm font-bold uppercase tracking-[0.18em]"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : null}
        {pending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}

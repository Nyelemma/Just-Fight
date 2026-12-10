"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { submitEnquiry } from "@/app/actions";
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
import { cn } from "@/lib/utils";

const fieldClass = "h-11 rounded-sm border-gold/20 bg-black/40 text-base md:text-sm";

const triggerVariants = {
  primary:
    "h-12 rounded-sm bg-primary px-7 font-heading text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground shadow-[0_4px_20px_rgba(220,38,38,0.28)] hover:bg-primary/85",
  gold: "h-12 rounded-sm border-2 border-gold bg-transparent px-7 font-heading text-sm font-bold uppercase tracking-[0.18em] text-gold hover:bg-gold/10",
  quiet:
    "h-9 rounded-sm bg-primary px-4 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary/85",
};

export function EnquiryDialog({
  title,
  subtitle,
  enquiryType,
  defaultClass,
  triggerLabel,
  triggerVariant = "primary",
  className,
}: {
  title: string;
  subtitle: string;
  enquiryType: string;
  defaultClass?: string;
  triggerLabel: string;
  triggerVariant?: keyof typeof triggerVariants;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    const result = await submitEnquiry(formData);
    setPending(false);
    if (result.ok) {
      toast.success(result.message);
      setOpen(false);
    } else {
      toast.error(result.message);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={cn(triggerVariants[triggerVariant], className)}>{triggerLabel}</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md border-gold/20 bg-[#120e0a]">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl uppercase tracking-[0.12em]">{title}</DialogTitle>
          <DialogDescription className="text-muted-foreground">{subtitle}</DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="grid gap-4">
          <input type="hidden" name="enquiry_type" value={enquiryType} />
          <div className="grid gap-2">
            <Label htmlFor={`name-${enquiryType}`}>Name</Label>
            <Input id={`name-${enquiryType}`} name="name" required autoComplete="name" className={fieldClass} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`email-${enquiryType}`}>Email</Label>
            <Input
              id={`email-${enquiryType}`}
              name="email"
              type="email"
              required
              autoComplete="email"
              className={fieldClass}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`phone-${enquiryType}`}>Phone</Label>
            <Input id={`phone-${enquiryType}`} name="phone" type="tel" autoComplete="tel" className={fieldClass} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`class-${enquiryType}`}>Preferred class</Label>
            <Input
              id={`class-${enquiryType}`}
              name="preferred_class"
              defaultValue={defaultClass}
              className={fieldClass}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`message-${enquiryType}`}>Message</Label>
            <Textarea
              id={`message-${enquiryType}`}
              name="message"
              rows={3}
              className="rounded-sm border-gold/20 bg-black/40"
            />
          </div>
          <Button
            type="submit"
            disabled={pending}
            className="h-12 rounded-sm font-heading text-sm font-bold uppercase tracking-[0.18em]"
          >
            {pending ? <Loader2 className="size-4 animate-spin" /> : null}
            {pending ? "Sending..." : "Send enquiry"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

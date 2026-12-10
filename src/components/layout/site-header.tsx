"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";

import { EnquiryDialog } from "@/components/enquiry-dialog";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { images, navItems, urls } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/92 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href={urls.home} className="flex-shrink-0" aria-label="Just Fight home">
          <Image
            src={images.logo}
            alt="Just Fight L4 — Combat & Fitness Gym"
            width={220}
            height={72}
            className="h-11 w-auto object-contain lg:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-sm px-2.5 py-2 font-heading text-[12px] font-medium uppercase tracking-[0.16em] transition-colors xl:px-3",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <EnquiryDialog
            title="Start training"
            subtitle="First class is free for newcomers. Drop your details and we'll get you on the mats."
            enquiryType="trial"
            triggerLabel="Start Training"
          />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Open menu">
              <MenuIcon className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full border-l border-gold/20 bg-background sm:max-w-md">
            <SheetHeader>
              <SheetTitle className="font-heading uppercase tracking-[0.18em]">Just Fight</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-1 px-4" aria-label="Mobile">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/5 py-4 font-heading text-lg font-semibold uppercase tracking-[0.16em]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-6">
                <EnquiryDialog
                  title="Start training"
                  subtitle="First class is free for newcomers."
                  enquiryType="trial"
                  triggerLabel="Start Training"
                  className="w-full"
                />
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

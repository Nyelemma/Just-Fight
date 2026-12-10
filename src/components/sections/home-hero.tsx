import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CreditCard, Dumbbell, Mail, Ticket } from "lucide-react";

import { Cta } from "@/components/cta";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { images, site, urls } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden">
      <Image
        src={images.gymInterior}
        alt="Just Fight L4 gym — strength area, kettlebells and combat training space"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.55)_0%,rgba(10,10,10,0.78)_55%,rgba(10,10,10,0.96)_100%)]" />
      <div className="relative mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col items-center justify-center px-4 py-24 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 font-heading text-xs uppercase tracking-[0.22em] text-gold">
          <span className="size-2 rounded-full bg-gold" />
          {site.tagline} · Liverpool L4
        </p>
        <h1 className="mt-8 max-w-4xl font-heading text-5xl font-bold uppercase leading-[0.92] tracking-[0.06em] md:text-7xl lg:text-8xl">
          Train hard.
          <br />
          Fight smart.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#d7cfc3] md:text-lg">{site.subheadline}</p>
        <div className="mt-8 grid w-full max-w-lg grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
          {["Combat group classes", "Sauna & showers", "Expert coaches", "All levels welcome"].map((item) => (
            <span
              key={item}
              className="rounded-sm border border-gold/20 bg-black/40 px-3 py-2 font-heading text-[11px] uppercase tracking-[0.14em] text-[#e8dfd2]"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Cta href={urls.classes}>View classes</Cta>
          <EnquiryDialog
            title="Start training"
            subtitle="First class is free for newcomers. Members train free."
            enquiryType="trial"
            triggerLabel="Start Training"
            triggerVariant="gold"
          />
        </div>
      </div>
    </section>
  );
}

const quickLinks = [
  { href: urls.timetable, label: "View Timetable", icon: CalendarDays },
  { href: urls.memberships, label: "Memberships", icon: CreditCard },
  { href: `${urls.memberships}#trial`, label: "Book a Trial", icon: Ticket },
  { href: urls.personalTraining, label: "Personal Training", icon: Dumbbell },
  { href: urls.contact, label: "Contact", icon: Mail },
];

export function QuickLinks() {
  return (
    <div className="relative z-10 -mt-8 px-4">
      <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-sm border border-gold/20 bg-[#120e0a] shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:grid-cols-5">
        {quickLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 border-gold/10 px-4 py-5 transition-colors hover:bg-gold/8 md:justify-center md:border-l first:border-l-0"
            style={{ borderLeftWidth: index === 0 ? 0 : undefined }}
          >
            <link.icon className="size-4 text-gold" />
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em]">{link.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

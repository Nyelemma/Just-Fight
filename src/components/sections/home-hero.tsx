import Link from "next/link";
import { CalendarDays, CreditCard, Dumbbell, Mail, Ticket } from "lucide-react";

import { Cta } from "@/components/cta";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { site, urls } from "@/lib/site";
import { ImageReveal } from "@toolkit/effects/image-reveal/ImageReveal";
import { SplitReveal } from "@toolkit/effects/text-reveal/SplitReveal";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0a0a0a]">
      <div className="grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.05fr_0.95fr]">
        {/* Photo: right half on desktop, a banner above the copy on mobile. */}
        <div className="relative h-[42svh] min-h-[260px] lg:order-2 lg:h-auto">
          <ImageReveal
            src="/images/gym-group-hero.webp"
            alt="Just Fight members on the red mats after a session at the Walton Road gym"
            trigger="load"
            direction="left"
            delay={0.1}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0"
            imgClassName="object-[50%_72%]"
          />
          {/* Fades the photo into the copy panel so the edge never fights the text. */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,#0a0a0a_100%)] lg:bg-[linear-gradient(to_right,#0a0a0a_0%,rgba(10,10,10,0)_22%)]" />
          <span className="absolute bottom-0 left-0 hidden h-full w-[3px] bg-[linear-gradient(to_bottom,#dc2626,#c6973b)] lg:block" />
        </div>

        <div className="relative flex flex-col justify-center px-4 pt-6 pb-20 sm:px-8 lg:order-1 lg:py-24 lg:pr-12 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 font-heading text-xs uppercase tracking-[0.22em] text-gold">
            <span className="size-2 rounded-full bg-gold" />
            {site.tagline} · Liverpool L4
          </p>
          <SplitReveal
            as="h1"
            trigger="load"
            type="lines"
            delay={0.2}
            className="mt-7 font-heading text-5xl font-bold uppercase leading-[0.92] tracking-[0.06em] sm:text-6xl xl:text-[5.25rem]"
          >
            Train hard.
            <br />
            <span className="text-primary">Fight smart.</span>
          </SplitReveal>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#d7cfc3] md:text-lg">{site.subheadline}</p>
          <ul className="mt-8 flex max-w-xl flex-wrap gap-2">
            {["Combat group classes", "Sauna & showers", "Expert coaches", "All levels welcome"].map((item) => (
              <li
                key={item}
                className="rounded-sm border border-gold/20 bg-white/[0.03] px-3 py-2 font-heading text-[11px] uppercase tracking-[0.14em] text-[#e8dfd2]"
              >
                {item}
              </li>
            ))}
          </ul>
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

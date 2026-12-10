import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { PageHero, Section } from "@/components/section";
import { LocationBlock } from "@/components/sections/home-sections";
import { location } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Just Fight, 221 Walton Road, Liverpool L4 4AH. Walk-ins welcome. Send a message about classes, memberships or kids training.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit"
        title="Get in touch"
        description="221 Walton Road, Liverpool L4 4AH. Walk-ins welcome. Sauna drop-in £5."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="font-heading text-2xl uppercase tracking-[0.12em]">Send a message</h2>
            <p className="mt-2 mb-6 text-sm text-muted-foreground">
              Name, email and message are required. We will get back to you.
            </p>
            <ContactForm />
          </div>
          <aside className="metal-card h-fit rounded-sm p-6">
            <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">Address</p>
            <p className="mt-3 font-heading text-lg uppercase">
              {location.street}
              <br />
              {location.city} {location.postcode}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{location.walkInsNote}</p>
          </aside>
        </div>
      </Section>
      <LocationBlock />
    </>
  );
}

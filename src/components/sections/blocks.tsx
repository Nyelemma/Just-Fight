import Image from "next/image";
import { Check } from "lucide-react";

import { CheckoutButton } from "@/components/checkout-button";
import { Cta } from "@/components/cta";
import { EnquiryDialog } from "@/components/enquiry-dialog";
import { JoinDialog } from "@/components/join-dialog";
import { Section, SectionHeading } from "@/components/section";
import { EquipmentNotice } from "@/components/sections/equipment-notice";
import { corporate, extraPasses, membershipIntro, membershipPlans, ptPricing, saunaInfo } from "@/data/pricing";
import { ptCoaches } from "@/data/team";
import { images, urls } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MembershipsBlock() {
  return (
    <Section id="memberships" tone="dark">
      <SectionHeading eyebrow="Join" title="Memberships" description={membershipIntro} />
      <div className="grid gap-5 md:grid-cols-3">
        {membershipPlans.map((plan) => (
          <article
            key={plan.id}
            className={cn(
              "metal-card relative flex flex-col rounded-sm p-7",
              plan.popular && "border-gold/50 shadow-[0_0_40px_rgba(198,151,59,0.12)]",
            )}
          >
            {plan.popular ? (
              <span className="absolute top-0 left-0 h-[3px] w-full bg-[linear-gradient(90deg,#dc2626,#c6973b)]" />
            ) : null}
            {plan.popular ? (
              <span className="mb-4 inline-flex self-start rounded-sm bg-gold px-2 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-foreground">
                Most popular
              </span>
            ) : null}
            <h3 className="font-heading text-xl uppercase tracking-[0.1em]">{plan.name}</h3>
            <p className="mt-4 font-heading text-4xl font-bold">
              {plan.price}
              {plan.period ? <span className="text-base font-medium text-muted-foreground">{plan.period}</span> : null}
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <JoinDialog plan={plan} className="w-full" variant={plan.popular ? "primary" : "gold"} />
            </div>
          </article>
        ))}
      </div>

      <div id="trial" className="mt-8 grid gap-3 sm:grid-cols-3">
        {extraPasses.map((pass) => (
          <div key={pass.id} className="metal-card flex items-center justify-between rounded-sm px-5 py-4">
            <div>
              <p className="font-heading uppercase tracking-[0.1em]">{pass.name}</p>
              <p className="text-gold">{pass.price}</p>
            </div>
            {pass.trial ? (
              <EnquiryDialog
                title="Book a trial class"
                subtitle="First class is free for newcomers."
                enquiryType="trial"
                triggerLabel={pass.cta}
                triggerVariant="quiet"
              />
            ) : pass.priceId && pass.mode ? (
              <CheckoutButton priceId={pass.priceId} mode={pass.mode} variant="quiet" className="h-9 px-4 text-[11px]">
                {pass.cta}
              </CheckoutButton>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <EquipmentNotice />
      </div>
    </Section>
  );
}

export function PersonalTrainingBlock() {
  return (
    <Section id="pt" tone="rust">
      <SectionHeading
        eyebrow="Coaching"
        title="Personal training"
        description="1-on-1 sessions with our expert coaches. Choose your discipline."
      />
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {ptPricing.disciplines.map((discipline) => (
          <span
            key={discipline}
            className="rounded-full border border-gold/25 px-3 py-1.5 font-heading text-xs uppercase tracking-[0.12em]"
          >
            {discipline}
          </span>
        ))}
      </div>
      <div className="mb-10 flex flex-wrap justify-center gap-10">
        {ptCoaches.map((coach) => (
          <div key={coach.name} className="text-center">
            <div className="mx-auto flex size-28 items-center justify-center rounded-full border-2 border-gold/50 bg-[linear-gradient(135deg,rgba(220,38,38,0.18),rgba(198,151,59,0.12))] font-heading text-2xl text-gold">
              {coach.name.slice(0, 1)}
            </div>
            <p className="mt-3 font-heading uppercase">{coach.name}</p>
            <p className="text-sm text-muted-foreground">{coach.spec}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
        <div className="metal-card rounded-sm p-6 text-center">
          <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">{ptPricing.session.label}</p>
          <p className="mt-2 font-heading text-4xl">
            {ptPricing.session.price}
            <span className="text-base text-muted-foreground">{ptPricing.session.period}</span>
          </p>
        </div>
        <div className="metal-card rounded-sm p-6 text-center">
          <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">{ptPricing.block.label}</p>
          <p className="mt-2 font-heading text-4xl">{ptPricing.block.price}</p>
          <p className="mt-1 text-sm text-gold">{ptPricing.block.note}</p>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">{ptPricing.note}</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CheckoutButton priceId={ptPricing.session.priceId} mode={ptPricing.session.mode}>
          Book a PT session
        </CheckoutButton>
        <CheckoutButton priceId={ptPricing.block.priceId} mode={ptPricing.block.mode} variant="gold">
          Buy 6 sessions
        </CheckoutButton>
      </div>
    </Section>
  );
}

export function SaunaBlock() {
  return (
    <Section id="sauna">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden rounded-sm border border-gold/20">
          <Image
            src={images.gymInterior}
            alt="Just Fight recovery and training space"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
        <div>
          <SectionHeading align="left" eyebrow="Recovery" title="Sauna & showers" description={saunaInfo.headline} />
          <div className="grid gap-4 sm:grid-cols-2">
            {[saunaInfo.members, saunaInfo.dropIn].map((item) => (
              <div key={item.label} className="metal-card rounded-sm p-5">
                <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">{item.label}</p>
                <p className="mt-2 font-heading text-3xl">{item.value}</p>
                <p className="mt-3 text-sm text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <CheckoutButton priceId={saunaInfo.dropIn.priceId} mode="payment">
              Book sauna slot
            </CheckoutButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function CorporateBlock() {
  return (
    <Section id="corporate">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" eyebrow="Teams" title={corporate.title} description={corporate.subtitle} />
          <div className="mb-6 grid grid-cols-2 gap-3">
            {corporate.facts.map((fact) => (
              <div key={fact.label} className="metal-card rounded-sm p-4">
                <p className="font-heading text-xs uppercase tracking-[0.14em] text-gold">{fact.label}</p>
                <p className="mt-1 font-heading text-lg uppercase">{fact.value}</p>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{corporate.body}</p>
          <div className="mt-6">
            <EnquiryDialog
              title="Plan your corporate session"
              subtitle="Tell us your team size and preferred dates. Groups up to 30, 7am–12:30pm, £60/person."
              enquiryType="corporate"
              triggerLabel="Plan your corporate session"
            />
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-sm border border-gold/20">
          <Image
            src={images.gymGroup}
            alt="Corporate team training session at Just Fight gym"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
      </div>
    </Section>
  );
}

export function ContactTeaser() {
  return (
    <Section id="contact-teaser" tone="dark">
      <div className="text-center">
        <SectionHeading
          title="Get in touch"
          description="Walk-ins welcome. Questions about classes, memberships or kids registration — send a message."
        />
        <Cta href={urls.contact}>Contact us</Cta>
      </div>
    </Section>
  );
}

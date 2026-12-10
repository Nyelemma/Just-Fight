import type { Metadata } from "next";

import { Cta } from "@/components/cta";
import { PageHero, Section } from "@/components/section";
import { EquipmentNotice } from "@/components/sections/equipment-notice";
import { KidsTeaser } from "@/components/sections/home-sections";
import { urls } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kids",
  description:
    "Kids classes at Just Fight Liverpool. Free kids classes, kids MMA, kids boxing and parent & kids sessions. Register with a signed waiver and proof of age before attending.",
};

export default function KidsPage() {
  return (
    <>
      <PageHero
        eyebrow="Young people"
        title="Kids classes"
        description="Safe, supervised combat sports training. Children must be registered with a signed waiver and proof of age before attending."
      />
      <KidsTeaser />
      <Section>
        <EquipmentNotice />
        <div className="mt-10 text-center">
          <Cta href={urls.registerChild}>Register your child</Cta>
        </div>
      </Section>
    </>
  );
}

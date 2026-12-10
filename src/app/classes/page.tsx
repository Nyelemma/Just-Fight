import type { Metadata } from "next";

import { Cta } from "@/components/cta";
import { PageHero, Section } from "@/components/section";
import { EquipmentNotice } from "@/components/sections/equipment-notice";
import { ClassesOverview, WhyJustFight } from "@/components/sections/home-sections";
import { urls } from "@/lib/site";

export const metadata: Metadata = {
  title: "Classes",
  description: "Boxing, kickboxing, wrestling, MMA, strength & conditioning and Box Fit at Just Fight, Liverpool L4.",
};

export default function ClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Train"
        title="Classes"
        description="Combat sports and conditioning, unisex, all levels welcome. Check the timetable for times and coaches."
      />
      <ClassesOverview />
      <Section>
        <EquipmentNotice />
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Cta href={urls.timetable}>View timetable</Cta>
          <Cta href={urls.memberships} variant="gold">
            Join now
          </Cta>
        </div>
      </Section>
      <WhyJustFight />
    </>
  );
}

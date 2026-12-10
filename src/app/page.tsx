import { Cta } from "@/components/cta";
import { Section, SectionHeading } from "@/components/section";
import { CorporateBlock, ContactTeaser, MembershipsBlock, PersonalTrainingBlock, SaunaBlock } from "@/components/sections/blocks";
import { HomeHero, QuickLinks } from "@/components/sections/home-hero";
import {
  ClassesOverview,
  CoachesBlock,
  GalleryPreview,
  KidsTeaser,
  LocationBlock,
  ReviewsPlaceholder,
  WhyJustFight,
} from "@/components/sections/home-sections";
import { TimetableBoard } from "@/components/timetable-board";
import { urls } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <QuickLinks />
      <WhyJustFight />
      <ClassesOverview />
      <Section id="timetable" tone="dark">
        <SectionHeading
          eyebrow="This week"
          title="Class timetable"
          description="All classes are unisex. Saunas and showers available all day. Walk-ins welcome."
        />
        <TimetableBoard />
        <div className="mt-8 text-center">
          <Cta href={urls.timetable} variant="gold">
            Full timetable
          </Cta>
        </div>
      </Section>
      <MembershipsBlock />
      <KidsTeaser />
      <SaunaBlock />
      <PersonalTrainingBlock />
      <CoachesBlock />
      <CorporateBlock />
      <GalleryPreview />
      <ReviewsPlaceholder />
      <LocationBlock />
      <ContactTeaser />
    </>
  );
}

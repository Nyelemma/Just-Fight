import type { Metadata } from "next";

import { PageHero } from "@/components/section";
import { CoachesBlock, GalleryPreview, WhyJustFight } from "@/components/sections/home-sections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Joseph Ainscough, Chris Fishgold and the coaches behind Just Fight, a combat and fitness gym on Walton Road, Liverpool.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Just Fight L4"
        title="About the gym"
        description="A combat and fitness gym in Liverpool. Wrestling, boxing, kickboxing, MMA, strength & conditioning, sauna and recovery. A proper training facility — no nonsense."
      />
      <WhyJustFight />
      <CoachesBlock />
      <GalleryPreview />
    </>
  );
}

import type { Metadata } from "next";

import { PageHero } from "@/components/section";
import { PersonalTrainingBlock } from "@/components/sections/blocks";
import { CoachesBlock } from "@/components/sections/home-sections";

export const metadata: Metadata = {
  title: "Personal Training",
  description:
    "1-to-1 and small-group PT at Just Fight. Boxing, wrestling, kickboxing, MMA, S&C and Box Fit. £30/hour or £150 for six sessions.",
};

export default function PersonalTrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Coaching"
        title="Personal training"
        description="1-on-1 or small group sessions. Male and female coaches. £30/hour, or £150 for a six-hour block."
      />
      <PersonalTrainingBlock />
      <CoachesBlock />
    </>
  );
}

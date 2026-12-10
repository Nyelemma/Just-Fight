import type { Metadata } from "next";

import { PageHero } from "@/components/section";
import { CorporateBlock } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Corporate Wellness",
  description:
    "Corporate team building at Just Fight Liverpool. Boxing, strength training and team challenges, 7am–12:30pm, groups up to 30, £60/person including breakfast and lunch.",
};

export default function CorporatePage() {
  return (
    <>
      <PageHero
        eyebrow="Teams"
        title="Corporate wellness"
        description="A morning of boxing, strength training and team challenges — followed by breakfast, lunch and drinks. Not your average corporate away day."
      />
      <CorporateBlock />
    </>
  );
}

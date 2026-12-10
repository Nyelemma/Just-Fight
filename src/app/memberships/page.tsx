import type { Metadata } from "next";

import { PageHero } from "@/components/section";
import { MembershipsBlock } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Memberships",
  description:
    "Morning, full and kids memberships at Just Fight Liverpool. No joining fee. No contracts. Sauna included. Trial class free.",
};

export default function MembershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Join"
        title="Memberships"
        description="No joining fee. No contracts. Sauna included in all memberships. Full membership is unlimited classes across every discipline."
      />
      <MembershipsBlock />
    </>
  );
}

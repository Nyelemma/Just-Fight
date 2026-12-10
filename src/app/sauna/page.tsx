import type { Metadata } from "next";

import { PageHero } from "@/components/section";
import { SaunaBlock } from "@/components/sections/blocks";

export const metadata: Metadata = {
  title: "Sauna & Recovery",
  description:
    "Sauna and showers at Just Fight Liverpool. Included with all memberships. Drop-in £5. Available all day.",
};

export default function SaunaPage() {
  return (
    <>
      <PageHero
        eyebrow="Recovery"
        title="Sauna & showers"
        description="Wind down after training. Saunas and showers available all day. Included with memberships. Drop-in £5."
      />
      <SaunaBlock />
    </>
  );
}

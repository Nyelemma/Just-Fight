import type { Metadata } from "next";

import { ChildRegistrationForm } from "@/components/child-registration-form";
import { PageHero, Section } from "@/components/section";
import { kidsInfo } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Register your child",
  description:
    "Register a child for Just Fight classes. A signed waiver and proof of age are required before attending.",
};

export default function RegisterChildPage() {
  return (
    <>
      <PageHero
        eyebrow="Kids"
        title="Register your child"
        description="Complete this form before your child's first class. A signed waiver and proof of age are required."
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="mb-8 rounded-sm border border-gold/20 bg-gold/5 p-4 text-sm text-muted-foreground">
            {kidsInfo.requirement}
          </p>
          <ChildRegistrationForm />
        </div>
      </Section>
    </>
  );
}

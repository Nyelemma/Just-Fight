import type { Metadata } from "next";

import { Cta } from "@/components/cta";
import { PageHero, Section } from "@/components/section";
import { urls } from "@/lib/site";

export const metadata: Metadata = {
  title: "Welcome to Just Fight",
  description: "Your Just Fight membership is set up.",
  robots: { index: false },
};

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="You're in"
        title="Welcome to Just Fight"
        description="Payment received — your membership is set up and the team has your details. Stripe will email you a receipt."
      />
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-muted-foreground">
            Pick a class on the timetable and come down. Remember to bring your own gloves and shin guards for MMA
            and kickboxing.
          </p>
          {plan === "kids" ? (
            <p className="mt-4 text-muted-foreground">
              Before your child&apos;s first class, please complete the registration form with a signed waiver and
              proof of age.
            </p>
          ) : null}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {plan === "kids" ? <Cta href={urls.registerChild}>Register your child</Cta> : null}
            <Cta href={urls.timetable} variant={plan === "kids" ? "gold" : "primary"}>
              View timetable
            </Cta>
          </div>
        </div>
      </Section>
    </>
  );
}

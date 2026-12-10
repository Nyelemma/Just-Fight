import type { Metadata } from "next";

import { PageHero, Section } from "@/components/section";
import { EquipmentNotice } from "@/components/sections/equipment-notice";
import { TimetableBoard } from "@/components/timetable-board";
import { days, disciplines, type Day, type Discipline } from "@/data/timetable";

export const metadata: Metadata = {
  title: "Timetable",
  description:
    "Just Fight class timetable — S&C, boxing, kids classes, K1, wrestling and MMA sparring in Liverpool L4.",
};

export default async function TimetablePage({
  searchParams,
}: {
  searchParams: Promise<{ day?: string; discipline?: string }>;
}) {
  const params = await searchParams;
  const day = days.includes(params.day as Day) ? (params.day as Day) : undefined;
  const discipline = disciplines.includes(params.discipline as Discipline)
    ? (params.discipline as Discipline)
    : undefined;

  return (
    <>
      <PageHero
        eyebrow="Schedule"
        title="Class timetable"
        description="All classes are unisex. Saunas and showers available all day. Walk-ins welcome."
      />
      <Section>
        <TimetableBoard initialDay={day} initialDiscipline={discipline} />
        <div className="mt-10">
          <EquipmentNotice />
        </div>
      </Section>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { EnquiryDialog } from "@/components/enquiry-dialog";
import {
  dayNames,
  days,
  disciplineLabels,
  disciplines,
  timetable,
  type Day,
  type Discipline,
  type Session,
} from "@/data/timetable";
import { urls } from "@/lib/site";
import { cn } from "@/lib/utils";

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-3 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.14em]",
        active ? "bg-gold text-gold-foreground" : "border border-gold/20 text-muted-foreground hover:text-gold",
      )}
    >
      {children}
    </button>
  );
}

function BookAction({ day, session }: { day: Day; session: Session }) {
  if (session.freeKids) {
    return (
      <Link
        href={urls.registerChild}
        className="inline-flex h-9 items-center rounded-sm bg-primary px-4 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary/85"
      >
        Register
      </Link>
    );
  }
  return (
    <EnquiryDialog
      title="Book this class"
      subtitle="Drop your details and we'll confirm your spot. Members train free — first class is on us for newcomers."
      enquiryType="class"
      defaultClass={`${dayNames[day]} ${session.time} — ${session.name}${session.coach ? ` (with ${session.coach})` : ""}`}
      triggerLabel="Book"
      triggerVariant="quiet"
    />
  );
}

export function TimetableBoard({
  initialDay,
  initialDiscipline,
}: {
  initialDay?: Day;
  initialDiscipline?: Discipline;
}) {
  const [day, setDay] = useState<Day>(initialDay ?? "Mon");
  const [filter, setFilter] = useState<Discipline | "all">(initialDiscipline ?? "all");

  const sessions = useMemo(() => {
    const list = timetable[day];
    return filter === "all" ? list : list.filter((session) => session.discipline === filter);
  }, [day, filter]);

  const empty = `No classes for this filter on ${dayNames[day]}.`;

  return (
    <div>
      <div className="mb-6 flex flex-wrap justify-center gap-1.5">
        {days.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDay(d)}
            className={cn(
              "rounded-sm px-3.5 py-2.5 font-heading text-sm font-semibold uppercase tracking-[0.12em] transition-all",
              day === d ? "bg-primary text-primary-foreground" : "metal-card text-muted-foreground hover:text-gold",
            )}
          >
            <span className="md:hidden">{d}</span>
            <span className="hidden md:inline">{dayNames[d]}</span>
          </button>
        ))}
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          All
        </FilterChip>
        {disciplines.map((key) => (
          <FilterChip key={key} active={filter === key} onClick={() => setFilter(key)}>
            {disciplineLabels[key]}
          </FilterChip>
        ))}
      </div>

      <p className="mb-6 text-center text-sm text-muted-foreground">
        All classes are unisex. Saunas &amp; showers available all day. Walk-ins welcome.
      </p>

      <div className="hidden overflow-hidden rounded-sm border border-gold/15 md:block">
        <table className="w-full text-left">
          <thead className="bg-black/40 font-heading text-xs uppercase tracking-[0.16em] text-gold">
            <tr>
              <th className="px-5 py-3">Time</th>
              <th className="px-5 py-3">Class</th>
              <th className="px-5 py-3">Discipline</th>
              <th className="px-5 py-3">Coach</th>
              <th className="px-5 py-3 text-right">Book</th>
            </tr>
          </thead>
          <tbody>
            {sessions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                  {empty}
                </td>
              </tr>
            ) : (
              sessions.map((session) => (
                <tr key={`${day}-${session.time}-${session.name}`} className="border-t border-gold/10 bg-[#14100a]/70">
                  <td className="px-5 py-4 font-heading text-gold">{session.time}</td>
                  <td className="px-5 py-4 font-heading font-semibold">{session.name}</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">{disciplineLabels[session.discipline]}</td>
                  <td className="px-5 py-4 text-sm">{session.coach}</td>
                  <td className="px-5 py-4 text-right">
                    <BookAction day={day} session={session} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {sessions.length === 0 ? (
          <p className="metal-card rounded-sm px-4 py-8 text-center text-muted-foreground">{empty}</p>
        ) : (
          sessions.map((session) => (
            <article
              key={`${day}-${session.time}-${session.name}`}
              className="metal-card flex items-start justify-between gap-3 rounded-sm border-l-[3px] border-l-gold p-4"
            >
              <div>
                <p className="font-heading text-sm text-gold">{session.time}</p>
                <h3 className="mt-1 font-heading text-base font-semibold">{session.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {disciplineLabels[session.discipline]} · {session.coach}
                </p>
              </div>
              <BookAction day={day} session={session} />
            </article>
          ))
        )}
      </div>
    </div>
  );
}

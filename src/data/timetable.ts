export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type Day = (typeof days)[number];

export const dayNames: Record<Day, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export const disciplineLabels = {
  boxing: "Boxing",
  kickboxing: "Kickboxing",
  wrestling: "Wrestling",
  mma: "MMA",
  sc: "S&C",
  boxfit: "Box Fit",
  kids: "Kids",
} as const;
export type Discipline = keyof typeof disciplineLabels;
export const disciplines = Object.keys(disciplineLabels) as Discipline[];

export type Session = {
  time: string;
  name: string;
  coach: string;
  discipline: Discipline;
  kids?: boolean;
  freeKids?: boolean;
};

export const timetable: Record<Day, Session[]> = {
  Mon: [
    { time: "6:30am", name: "S&C / Kettlebells / Boxing", coach: "Joe", discipline: "sc" },
    { time: "4:00pm", name: "Free Kids Class (Age 11-15)", coach: "Joe", discipline: "kids", kids: true, freeKids: true },
    { time: "6:00pm", name: "K1", coach: "Chris", discipline: "kickboxing" },
    { time: "7:00pm", name: "Submission Wrestling", coach: "Chris", discipline: "wrestling" },
    { time: "8:00pm", name: "3-5 Rounds MMA Sparring", coach: "Chris", discipline: "mma" },
  ],
  Tue: [
    { time: "6:30am", name: "Glutes & Core", coach: "Megan", discipline: "sc" },
    { time: "5:00pm", name: "Kids MMA", coach: "Chris", discipline: "kids", kids: true },
    { time: "6:00pm", name: "Wrestling for MMA", coach: "Chris", discipline: "wrestling" },
    { time: "7:00pm", name: "Boxing", coach: "Joe", discipline: "boxing" },
    { time: "8:00pm", name: "Shoot Box Sparring", coach: "Chris", discipline: "mma" },
  ],
  Wed: [
    { time: "6:30am", name: "S&C / Kettlebells / Boxing", coach: "Joe", discipline: "sc" },
    { time: "4:00pm", name: "Free Kids Class (Age 5-10)", coach: "Joe", discipline: "kids", kids: true, freeKids: true },
    { time: "6:00pm", name: "K1", coach: "Chris", discipline: "kickboxing" },
    { time: "7:00pm", name: "Submission Wrestling", coach: "Chris", discipline: "wrestling" },
    { time: "8:00pm", name: "3-5 Rounds MMA Sparring", coach: "Chris", discipline: "mma" },
  ],
  Thu: [
    { time: "6:30am", name: "Glutes & Core", coach: "Megan", discipline: "sc" },
    { time: "9:30am", name: "Boxfit", coach: "Denise", discipline: "boxfit" },
    { time: "5:00pm", name: "Kids MMA", coach: "Chris", discipline: "kids", kids: true },
    { time: "6:00pm", name: "Wrestling for MMA", coach: "Chris", discipline: "wrestling" },
    { time: "7:00pm", name: "Boxing", coach: "Joe", discipline: "boxing" },
    { time: "8:00pm", name: "Shoot Box Sparring", coach: "Chris", discipline: "mma" },
  ],
  Fri: [
    { time: "6:30am", name: "Full Body S&C / Kettlebells", coach: "Anne Marie", discipline: "sc" },
    { time: "5:00pm", name: "Kids Boxing (Age 8-15)", coach: "Denise", discipline: "kids", kids: true },
  ],
  Sat: [
    { time: "7:15am", name: "S&C / Kettlebells / Boxing", coach: "Joe", discipline: "sc" },
    { time: "10:00am", name: "Parent & Kids (Age 5-11)", coach: "Joe", discipline: "kids", kids: true },
  ],
  Sun: [
    { time: "10:00am", name: "Parent & Kids (Age 5-11)", coach: "Tasha", discipline: "kids", kids: true },
  ],
};

import { images } from "@/lib/site";

export type GymClass = {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  audience: string;
  equipment?: string;
  cta: { label: string; href: string };
};

export const classes: GymClass[] = [
  {
    slug: "boxing",
    name: "Boxing",
    image: images.gymTeam,
    imageAlt: "Boxing training at Just Fight gym",
    description:
      "Technical boxing with founder Joseph Ainscough. Evening boxing sessions sit alongside morning S&C that mixes kettlebells and boxing work.",
    audience: "All levels. Unisex. Beginners through experienced boxers.",
    cta: { label: "View Timetable", href: "/timetable?discipline=boxing" },
  },
  {
    slug: "kickboxing",
    name: "Kickboxing",
    image: images.gymGroup,
    imageAlt: "Kickboxing and K1 training at Just Fight",
    description:
      "K1 kickboxing with Chris Fishgold — evening striking sessions built around proper combat sports coaching, not a fitness-class imitation.",
    audience: "Adults. All levels welcome.",
    equipment: "Boxing gloves and shin guards.",
    cta: { label: "View Timetable", href: "/timetable?discipline=kickboxing" },
  },
  {
    slug: "wrestling",
    name: "Wrestling",
    image: images.gymInterior,
    imageAlt: "Wrestling mats and training area at Just Fight",
    description:
      "Submission wrestling and wrestling for MMA, coached by Chris Fishgold. Evening grappling sessions built for fighters and first-timers alike.",
    audience: "Adults. All levels welcome.",
    cta: { label: "View Timetable", href: "/timetable?discipline=wrestling" },
  },
  {
    slug: "mma",
    name: "MMA",
    image: images.gymGroup,
    imageAlt: "MMA sparring at Just Fight L4",
    description:
      "3–5 rounds of MMA sparring plus shoot box sparring, coached by former Cage Warriors champion Chris Fishgold. Real rounds, real coaching — not a padded fitness session.",
    audience: "Adults ready to spar. Ask a coach if you are new to MMA.",
    equipment: "MMA sparring gloves (minimum 8oz) and shin guards.",
    cta: { label: "View Timetable", href: "/timetable?discipline=mma" },
  },
  {
    slug: "sc",
    name: "Strength & Conditioning",
    image: images.gymInterior,
    imageAlt: "Kettlebells and strength area at Just Fight",
    description:
      "Morning S&C, kettlebells, glutes & core, and full-body sessions. Built for fighters and for people who want to train hard without a combat class that day.",
    audience: "All levels. Early sessions from 6:30am.",
    cta: { label: "View Timetable", href: "/timetable?discipline=sc" },
  },
  {
    slug: "boxfit",
    name: "Box Fit",
    image: images.gymTeam,
    imageAlt: "Box Fit session at Just Fight",
    description:
      "Boxfit with Denise — Thursday mornings. Boxing-based conditioning that sits alongside the gym’s S&C and combat timetable.",
    audience: "Adults looking for boxing-based fitness.",
    cta: { label: "View Timetable", href: "/timetable?discipline=boxfit" },
  },
];

export const equipmentRules = {
  title: "Bring your own equipment",
  intro: "All members must bring their own equipment to classes:",
  items: [
    {
      discipline: "MMA classes",
      detail: "MMA sparring gloves (minimum 8oz) and shin guards",
    },
    { discipline: "Kickboxing classes", detail: "Boxing gloves and shin guards" },
  ],
  footer:
    "Equipment is not provided by the gym. If you're unsure what to bring, ask your coach before your first session.",
};

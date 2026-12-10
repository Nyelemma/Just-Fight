import { images } from "@/lib/site";

export const featuredCoaches = [
  {
    name: "Joseph Ainscough",
    role: "Founder — Boxing",
    disciplines: ["Boxing", "S&C"],
    initials: "JA",
    bio: "Started boxing at age 7 and never looked back. After losing his first two fights, Joe kept grafting — going on to win numerous North West titles and reaching a Junior ABA final in 1997. In 1999, aged just 19, he defeated opponents over a decade older to win Liverpool's first Light Heavyweight ABA title since 1976 — a title previously held by John Conteh. He represented England at senior level against an Olympic silver medallist and reached two further ABA finals in the mid-2000s. After a professional career mixing with elite-level fighters, Joe now channels decades of world-class coaching knowledge into building Just Fight — a place where everyone, especially young people, can train hard, learn to defend themselves, and live an active life.",
  },
  {
    name: "Chris Fishgold",
    role: "MMA Coach",
    disciplines: ["MMA", "Wrestling", "Kickboxing"],
    initials: "CF",
    bio: "Liverpool's own Chris Fishgold is a former Cage Warriors lightweight champion who defended his title on home soil before stepping up to fight in the UFC, and has since competed in Bare Knuckle Fighting Championship. He brings that top-level fight experience to Just Fight's evening sessions — MMA sparring, shoot box sparring, wrestling for MMA, submission wrestling and K1 — coaching everyone from first-timers to competing fighters.",
  },
];

export const coachingTeam = [
  { name: "Joe", spec: "Boxing & S&C" },
  { name: "Denise", spec: "Box Fit, Kids Boxing & PT (S&C / Fitness / Boxing)" },
  { name: "Megan", spec: "S&C / Fitness / Boxing PT" },
  { name: "Anne Marie", spec: "S&C / Fitness / Boxing PT" },
];

export const ptCoaches = [
  { name: "Joseph", spec: "Boxing & S&C" },
  { name: "Chris Fishgold", spec: "MMA, Wrestling & Kickboxing" },
];

export type GalleryItem = {
  type: "image" | "video";
  src: string;
  alt: string;
  featured?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    type: "image",
    src: images.gymTeam,
    alt: "Just Fight gym interior with scaffold rig and training area",
    featured: true,
  },
  { type: "video", src: "/videos/training.mp4", alt: "Training footage at Just Fight gym" },
  { type: "image", src: images.gymGroup, alt: "Group photo at Just Fight gym opening event" },
  {
    type: "image",
    src: images.gymInterior,
    alt: "Just Fight L4 gym — powered by Cara Brickwork, kettlebells and weight area",
  },
  { type: "video", src: "/videos/boxing.mp4", alt: "Boxing training at Just Fight" },
  { type: "video", src: "/videos/kickboxing.mp4", alt: "Kickboxing session at Just Fight" },
  { type: "video", src: "/videos/walkthrough.mp4", alt: "Gym walkthrough at Just Fight" },
  { type: "video", src: "/videos/sparring.mp4", alt: "Sparring session at Just Fight" },
];

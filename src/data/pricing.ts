import { stripePrices } from "@/lib/site";

export type CheckoutMode = "subscription" | "payment";

export type MembershipPlan = {
  id: "morning" | "full" | "kids";
  name: string;
  price: string;
  period?: string;
  popular?: boolean;
  features: string[];
  priceId: string;
  mode: CheckoutMode;
  cta: string;
};

export const membershipIntro =
  "No joining fee. No contracts. Sauna included in all memberships.";

export const membershipPlans: MembershipPlan[] = [
  {
    id: "morning",
    name: "Morning Membership",
    price: "£60",
    period: "/month",
    features: [
      "All classes before 11am",
      "S&C, strength, yoga, box fit",
      "Sauna & showers included",
      "Perfect for early risers",
    ],
    priceId: stripePrices.morningMembership,
    mode: "subscription",
    cta: "Join Morning",
  },
  {
    id: "full",
    name: "Full Membership",
    price: "£60",
    period: "/month",
    popular: true,
    features: [
      "Unlimited classes",
      "All disciplines",
      "Sauna & showers included",
      "Open gym access",
      "Book any session",
    ],
    priceId: stripePrices.fullMembership,
    mode: "subscription",
    cta: "Join Full",
  },
  {
    id: "kids",
    name: "Kids Membership",
    price: "£40",
    period: "/month",
    features: [
      "Ages 8–14",
      "MMA & boxing classes",
      "Friday boxing session",
      "Safe, supervised training",
    ],
    priceId: stripePrices.kidsMembership,
    mode: "subscription",
    cta: "Join Kids",
  },
];

export type ExtraPass = {
  id: string;
  name: string;
  price: string;
  features: string[];
  priceId?: string;
  mode?: CheckoutMode;
  trial?: boolean;
  cta: string;
};

export const extraPasses: ExtraPass[] = [
  {
    id: "day-pass",
    name: "Day Pass",
    price: "£10",
    features: ["Train for the day", "Walk-ins welcome"],
    priceId: stripePrices.dayPass,
    mode: "payment",
    cta: "Buy Day Pass",
  },
  {
    id: "trial",
    name: "Trial Class",
    price: "FREE",
    features: ["First class on us for newcomers", "Members train free"],
    trial: true,
    cta: "Book a Trial",
  },
  {
    id: "sauna",
    name: "Sauna Drop-in",
    price: "£5",
    features: ["Walk-ins welcome", "Pay at reception or book a slot online"],
    priceId: stripePrices.saunaDropIn,
    mode: "payment",
    cta: "Book Sauna",
  },
];

export const ptPricing = {
  session: {
    label: "PT Session",
    price: "£30",
    period: "/hour",
    priceId: stripePrices.ptSession,
    mode: "payment" as CheckoutMode,
    cta: "Book a PT Session",
  },
  block: {
    label: "PT Block (6 hours)",
    price: "£150",
    note: "Save £30",
    priceId: stripePrices.ptBlock,
    mode: "payment" as CheckoutMode,
    cta: "Buy 6 Sessions",
  },
  disciplines: ["Wrestling", "Boxing", "Kickboxing", "MMA", "Strength & Conditioning", "Box Fit"],
  note: "Male and female coaches available. 1-on-1 or small group sessions.",
};

export const saunaInfo = {
  headline: "Wind down after training. Saunas and showers available all day.",
  members: {
    label: "Members",
    value: "Included",
    detail:
      "Sauna & showers are included with all memberships. Use them any time you train — no extra charge.",
  },
  dropIn: {
    label: "Drop-in",
    value: "£5",
    detail: "Walk-ins welcome. Pay at reception or book a slot online.",
    priceId: stripePrices.saunaDropIn,
  },
};

export const kidsInfo = {
  title: "Kids & young people",
  intro:
    "Just Fight is a place where young people can train hard, learn to defend themselves, and live an active life — with proper coaching and a signed waiver in place first.",
  requirement:
    "All children must be registered with a signed waiver and proof of age before attending. Register your child online before their first class.",
  membershipAges: "8–14",
  offerings: [
    {
      name: "Free Kids Class",
      detail: "Monday 4:00pm (ages 11–15) and Wednesday 4:00pm (ages 5–10), with Joe.",
    },
    { name: "Kids MMA", detail: "Tuesday and Thursday 5:00pm, with Chris." },
    { name: "Kids Boxing", detail: "Friday 5:00pm (ages 8–15), with Denise." },
    {
      name: "Parent & Kids",
      detail: "Saturday 10:00am with Joe and Sunday 10:00am with Tasha (ages 5–11).",
    },
  ],
};

export const corporate = {
  title: "Corporate Wellness",
  subtitle: "Team building with a difference. Get your team fighting fit.",
  facts: [
    { label: "Time", value: "7am – 12:30pm" },
    { label: "Group size", value: "Up to 30" },
    { label: "Price", value: "£60/person" },
    { label: "Includes", value: "Breakfast & lunch" },
  ],
  body: "A morning of boxing, strength training, and team challenges — followed by breakfast, lunch, and drinks. Dates arranged to suit your team. Not your average corporate away day.",
};

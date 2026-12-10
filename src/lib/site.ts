export const site = {
  name: "Just Fight",
  legalName: "Just Fight Ltd",
  shortName: "Just Fight L4",
  tagline: "Combat & Fitness Gym",
  headline: "Train hard. Fight smart.",
  subheadline:
    "Wrestling. Boxing. Kickboxing. MMA. Strength & Conditioning. Sauna & recovery. A proper training facility — no nonsense.",
  description:
    "Combat sports gym in Liverpool. Boxing, kickboxing, wrestling, MMA, strength & conditioning, sauna & recovery. 221 Walton Road, L4 4AH. No joining fee. No contracts.",
  url: "https://justfight.co.uk",
  year: 2026,
};

export const location = {
  street: "221 Walton Road",
  city: "Liverpool",
  postcode: "L4 4AH",
  country: "GB",
  countryName: "United Kingdom",
  full: "221 Walton Road, Liverpool L4 4AH",
  walkInsNote: "Walk-ins welcome. Sauna drop-in £5. Day pass £10.",
};

export const urls = {
  home: "/",
  classes: "/classes",
  timetable: "/timetable",
  memberships: "/memberships",
  personalTraining: "/personal-training",
  about: "/about",
  contact: "/contact",
  kids: "/kids",
  sauna: "/sauna",
  corporate: "/corporate",
  gallery: "/gallery",
  registerChild: "/register-child",
  welcome: "/welcome",
  mapsEmbed:
    "https://maps.google.com/maps?q=221%20Walton%20Road%2C%20Liverpool%20L4%204AH&t=&z=16&ie=UTF8&iwloc=&output=embed",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=221+Walton+Road,+Liverpool+L4+4AH",
  instagram: "",
  facebook: "",
};

export const images = {
  logo: "/images/logo.jpg",
  gymInterior: "/images/gym-interior.jpg",
  gymGroup: "/images/gym-group.jpg",
  gymTeam: "/images/gym-team.jpg",
  chainBorder: "/images/chain-border.png",
  favicon: "/favicon.jpg",
};

export const navItems = [
  { label: "Home", href: urls.home },
  { label: "Classes", href: urls.classes },
  { label: "Timetable", href: urls.timetable },
  { label: "Memberships", href: urls.memberships },
  { label: "Personal Training", href: urls.personalTraining },
  { label: "About", href: urls.about },
  { label: "Contact", href: urls.contact },
];

export const footerNav = [
  { label: "Classes", href: urls.classes },
  { label: "Timetable", href: urls.timetable },
  { label: "Memberships", href: urls.memberships },
  { label: "Kids", href: urls.kids },
  { label: "Sauna & Recovery", href: urls.sauna },
  { label: "Personal Training", href: urls.personalTraining },
  { label: "Corporate Wellness", href: urls.corporate },
  { label: "The Gym", href: urls.gallery },
  { label: "Meet the Team", href: urls.about },
  { label: "Contact", href: urls.contact },
];

/** Live Stripe price IDs used by Just Fight's checkout. */
export const stripePrices = {
  morningMembership: "price_1TP1Mx07f9t7xNXrtieTPwdm",
  fullMembership: "price_1U14TB07f9t7xNXruvKB6kBH",
  kidsMembership: "price_1U14TS07f9t7xNXroJxyGhZU",
  dayPass: "price_1TP1OA07f9t7xNXrENeSrmLu",
  saunaDropIn: "price_1TP1Og07f9t7xNXrporJdsJQ",
  ptSession: "price_1TP1P107f9t7xNXrhr8hmEOI",
  ptBlock: "price_1TP1PM07f9t7xNXrxUSH6xFz",
};

/** Human-readable names for each Stripe price, used in new-member emails and the sheet. */
export const priceLabels: Record<string, string> = {
  [stripePrices.morningMembership]: "Morning Membership (£60/month)",
  [stripePrices.fullMembership]: "Full Membership (£60/month)",
  [stripePrices.kidsMembership]: "Kids Membership (£40/month)",
  [stripePrices.dayPass]: "Day Pass (£10)",
  [stripePrices.saunaDropIn]: "Sauna Drop-in (£5)",
  [stripePrices.ptSession]: "PT Session (£30)",
  [stripePrices.ptBlock]: "PT Block — 6 hours (£150)",
};

/** Just Fight's existing Supabase backend (enquiries, kids registrations, Stripe checkout). */
export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://switvycerlrsqdoabxqf.supabase.co",
  anonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3aXR2eWNlcmxyc3Fkb2FieHFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0Mzg4OTQsImV4cCI6MjA5MjAxNDg5NH0.mSJM3VVIBCadpVu8CsbOn68MYKUe03CbHKMtHvH3bHk",
  checkoutFunction: "create-checkout",
};

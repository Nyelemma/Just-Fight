import Image from "next/image";
import Link from "next/link";

import { Cta } from "@/components/cta";
import { Section, SectionHeading } from "@/components/section";
import { classes } from "@/data/classes";
import { kidsInfo } from "@/data/pricing";
import { coachingTeam, featuredCoaches, galleryItems } from "@/data/team";
import { images, urls } from "@/lib/site";

const whyPoints = [
  {
    title: "Real combat sports",
    body: "Boxing, kickboxing, wrestling and MMA coached by people who have actually fought — not a commercial gym with pads on the wall.",
  },
  {
    title: "Experienced coaches",
    body: "Founder Joseph Ainscough built Just Fight on decades of competitive boxing, and former Cage Warriors champion Chris Fishgold leads MMA. The coaching team includes Denise, Megan and Anne Marie.",
  },
  {
    title: "Serious training, all levels",
    body: "Unisex classes. Beginners welcome. Morning S&C and evening combat. A no-nonsense room that still makes space for young people and first-timers.",
  },
  {
    title: "Train, then recover",
    body: "Sauna and showers are included with memberships and available all day. Finish the session properly.",
  },
];

export function WhyJustFight() {
  return (
    <Section id="why">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why Just Fight"
            title="A proper training facility"
            description="Not a chain gym. Not a fitness franchise. Combat sports, strength work and recovery in L4 — no joining fee, no contracts."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {whyPoints.map((point) => (
              <article key={point.title}>
                <h3 className="font-heading text-lg uppercase tracking-[0.08em] text-gold">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-gold/20">
          <Image
            src={images.gymGroup}
            alt="Just Fight community on the mats"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </div>
    </Section>
  );
}

export function ClassesOverview() {
  return (
    <Section id="classes" tone="rust">
      <SectionHeading
        eyebrow="Disciplines"
        title="Classes"
        description="Combat sports and conditioning under one roof. Check the timetable for days, times and coaches."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((item) => (
          <article key={item.slug} className="metal-card group overflow-hidden rounded-sm">
            <div className="relative h-48 overflow-hidden">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <h3 className="absolute bottom-3 left-4 font-heading text-2xl uppercase tracking-[0.1em]">{item.name}</h3>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.12em] text-gold">{item.audience}</p>
              {item.equipment ? <p className="mt-2 text-sm text-red-300">Bring: {item.equipment}</p> : null}
              <Link
                href={item.cta.href}
                className="mt-4 inline-flex font-heading text-xs font-bold uppercase tracking-[0.16em] text-foreground underline-offset-4 hover:text-gold hover:underline"
              >
                {item.cta.label}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function CoachesBlock() {
  return (
    <Section id="team" tone="dark">
      <SectionHeading eyebrow="Coaches" title="Meet the team" description="The people behind Just Fight." />
      <div className="grid gap-6 lg:grid-cols-2">
        {featuredCoaches.map((coach) => (
          <article key={coach.name} className="metal-card rounded-sm p-7 md:p-8">
            <div className="flex items-center gap-4">
              <div className="flex size-20 items-center justify-center rounded-full border-2 border-gold/50 bg-[linear-gradient(135deg,rgba(220,38,38,0.2),rgba(198,151,59,0.15))] font-heading text-2xl text-gold">
                {coach.initials}
              </div>
              <div>
                <h3 className="font-heading text-2xl uppercase tracking-[0.06em]">{coach.name}</h3>
                <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">{coach.role}</p>
                <p className="mt-1 text-xs text-muted-foreground">{coach.disciplines.join(" · ")}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{coach.bio}</p>
          </article>
        ))}
      </div>
      <div className="mt-12 text-center">
        <p className="font-heading text-sm uppercase tracking-[0.22em] text-gold">Our coaches</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coachingTeam.map((coach) => (
            <div key={coach.name} className="metal-card rounded-sm px-4 py-5">
              <p className="font-heading text-lg uppercase">{coach.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{coach.spec}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function GalleryPreview() {
  return (
    <Section id="gallery">
      <SectionHeading eyebrow="Facility" title="The gym" description="A proper training facility. See for yourself." />
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {galleryItems.slice(0, 6).map((item, index) => (
          <div
            key={item.src}
            className={
              index === 0
                ? "relative col-span-2 row-span-2 min-h-[280px] overflow-hidden rounded-sm md:min-h-[420px]"
                : "relative min-h-[160px] overflow-hidden rounded-sm md:min-h-[200px]"
            }
          >
            {item.type === "video" ? (
              <video
                src={item.src}
                muted
                loop
                playsInline
                controls
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label={item.alt}
              />
            ) : (
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="50vw" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Cta href={urls.gallery} variant="gold">
          View gallery
        </Cta>
      </div>
    </Section>
  );
}

export function KidsTeaser() {
  return (
    <Section id="kids">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading align="left" eyebrow="Young people" title={kidsInfo.title} description={kidsInfo.intro} />
          <ul className="space-y-4">
            {kidsInfo.offerings.map((offering) => (
              <li key={offering.name} className="border-l-2 border-gold pl-4">
                <p className="font-heading uppercase tracking-[0.1em]">{offering.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{offering.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{kidsInfo.requirement}</p>
          <div className="mt-6">
            <Cta href={urls.registerChild}>Register your child</Cta>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-sm border border-gold/20">
          <Image
            src={images.gymGroup}
            alt="Young people and adults training together at Just Fight"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </Section>
  );
}

export function LocationBlock() {
  return (
    <Section id="location">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Find us"
            title="221 Walton Road"
            description="Liverpool L4 4AH. Walk-ins welcome. Sauna drop-in £5. Day pass £10."
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Cta href={urls.directions} external>
              Get directions
            </Cta>
            <Cta href={urls.contact} variant="gold">
              Contact us
            </Cta>
          </div>
        </div>
        <div className="overflow-hidden rounded-sm border border-gold/20 bg-black">
          <iframe
            title="Map of Just Fight, 221 Walton Road, Liverpool"
            src={urls.mapsEmbed}
            className="h-[320px] w-full grayscale contrast-125"
            loading="lazy"
          />
        </div>
      </div>
    </Section>
  );
}

export function ReviewsPlaceholder() {
  return (
    <Section tone="rust">
      <SectionHeading
        eyebrow="Social proof"
        title="What members say"
        description="Verified member reviews will sit here. We do not invent testimonials — this section is ready to populate from real feedback."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {["Boxing", "Kids classes", "S&C & recovery"].map((label) => (
          <div key={label} className="metal-card flex min-h-[180px] flex-col justify-between rounded-sm p-6">
            <p className="text-sm text-muted-foreground">Review slot reserved.</p>
            <p className="font-heading text-xs uppercase tracking-[0.16em] text-gold">{label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

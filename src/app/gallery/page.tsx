import type { Metadata } from "next";
import Image from "next/image";

import { PageHero, Section } from "@/components/section";
import { galleryItems } from "@/data/team";

export const metadata: Metadata = {
  title: "The Gym",
  description: "Inside Just Fight L4 — training areas, equipment and the combat sports floor on Walton Road, Liverpool.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Facility"
        title="The gym"
        description="A proper training facility. Mats, strength area, heavy bags and the room we train in every day."
      />
      <Section>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <div
              key={item.src}
              className={
                item.featured
                  ? "relative min-h-[320px] overflow-hidden rounded-sm border border-gold/15 sm:col-span-2 lg:row-span-2 lg:min-h-[520px]"
                  : "relative min-h-[260px] overflow-hidden rounded-sm border border-gold/15"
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
                  className="absolute inset-0 h-full w-full object-cover"
                  aria-label={item.alt}
                />
              ) : (
                <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" />
              )}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

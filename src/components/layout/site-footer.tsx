import Image from "next/image";
import Link from "next/link";

import { footerNav, images, location, site, urls } from "@/lib/site";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-[#120e0a]">
      <Image
        src={images.chainBorder}
        alt=""
        width={1600}
        height={40}
        className="pointer-events-none absolute top-0 h-5 w-full object-cover opacity-30"
        aria-hidden
      />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-6">
        <div>
          <Image src={images.logo} alt={site.shortName} width={200} height={64} className="h-14 w-auto object-contain" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.tagline}. {site.subheadline}
          </p>
          <p className="mt-4 font-heading text-sm uppercase tracking-[0.14em] text-gold">{location.full}</p>
        </div>
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">Train</p>
          <ul className="mt-4 space-y-2">
            {footerNav.slice(0, 5).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">The gym</p>
          <ul className="mt-4 space-y-2">
            {footerNav.slice(5).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={urls.directions} className={linkClass} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            © {site.year} {site.legalName}. All rights reserved.
          </p>
          <p>221 Walton Road · Liverpool · L4 4AH</p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { Barlow, Oswald } from "next/font/google";
import Script from "next/script";

import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Toaster } from "@/components/ui/sonner";
import { images, location, site } from "@/lib/site";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const defaultTitle = `${site.shortName} — Combat Sports Gym Liverpool`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: images.favicon },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    images: [{ url: images.gymInterior, alt: "Just Fight gym interior, Liverpool L4" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: [images.gymInterior],
  },
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.shortName,
  description: site.description,
  url: site.url,
  image: `${site.url}${images.logo}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: location.street,
    addressLocality: location.city,
    postalCode: location.postcode,
    addressCountry: location.country,
  },
  priceRange: "££",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${oswald.variable} ${barlow.variable} h-full scroll-smooth`}>
      <head>
        <Script id="tk-js" strategy="beforeInteractive">{`document.documentElement.classList.add("tk-js")`}</Script>
      </head>
      <body className={`${barlow.className} min-h-full flex flex-col bg-background text-foreground`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}

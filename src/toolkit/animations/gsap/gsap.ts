"use client";
/**
 * Single entry point for GSAP. Import gsap and plugins from here (never from "gsap" directly)
 * so plugins are registered exactly once and defaults are shared across a site.
 *
 * GSAP and all its plugins (incl. SplitText) are free under the GSAP Standard License.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.1 });
  // Avoids the "jump" when mobile browser chrome shows/hides.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Shared motion tokens. Tune per brand: calmer brands → longer, softer; energetic → shorter, punchier. */
export const ease = {
  out: "expo.out",
  inOut: "expo.inOut",
  soft: "power3.out",
  snap: "power4.inOut",
  spring: "elastic.out(1, 0.6)",
} as const;

export const duration = { fast: 0.5, base: 1.1, slow: 1.6 } as const;

/** gsap.matchMedia conditions. Wrap motion in `mm.add(motionOK, ...)` so reduced-motion users get static content. */
export const media = {
  motionOK: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 768px)",
  mobile: "(max-width: 767px)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };

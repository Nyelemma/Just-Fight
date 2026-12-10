"use client";
import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, media } from "@toolkit/animations/gsap/gsap";
import { cn, type TextTag } from "@toolkit/lib/utils";

type Props = {
  children: ReactNode;
  as?: TextTag;
  className?: string;
  /** What to animate. Lines = editorial, words = punchy, chars = display headlines only. */
  type?: "lines" | "words" | "chars";
  /** "scroll" waits for the element to enter the viewport; "load" plays immediately (heroes). */
  trigger?: "scroll" | "load";
  delay?: number;
  stagger?: number;
  duration?: number;
  /** ScrollTrigger start, e.g. "top 85%". */
  start?: string;
};

/**
 * Masked text reveal using GSAP SplitText. Re-splits on resize/font load (autoSplit) so line
 * breaks are always correct. Headings (h1-h6) keep aria: "auto", which labels the heading.
 * Other tags can't carry aria-label, so they render an sr-only copy for screen readers plus an
 * aria-hidden visual copy that gets split instead.
 * Hidden until animated via [data-tk-hide] to avoid a flash of unanimated text.
 */
export function SplitReveal({
  children,
  as = "div",
  className,
  type = "lines",
  trigger = "scroll",
  delay = 0,
  stagger,
  duration = 1.2,
  start = "top 85%",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as as "div"; // narrow the union so JSX ref typing stays simple
  const labelled = /^h[1-6]$/.test(as);
  const visual = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(media.motionOK, () => {
        const split = SplitText.create(labelled ? el : visual.current!, {
          type: type === "chars" ? "lines,words,chars" : type === "words" ? "lines,words" : "lines",
          mask: type === "chars" ? "words" : "lines",
          autoSplit: true,
          aria: labelled ? "auto" : "none",
          onSplit(self) {
            gsap.set(el, { visibility: "visible" });
            // Masks are exactly one line box tall, so tight leading (< ~1.1) clips descenders
            // (g, j, y) and accents. Pad each mask and pull the padding back with negative margins
            // so the layout is unchanged but glyphs that overhang the line box stay visible.
            gsap.set(self.masks, { paddingBlock: "0.14em", marginBlock: "-0.14em" });
            return gsap.from(self[type], {
              yPercent: 130,
              rotate: type === "lines" ? 0 : 4,
              duration,
              delay,
              stagger: stagger ?? (type === "chars" ? 0.025 : type === "words" ? 0.05 : 0.1),
              ease: "expo.out",
              scrollTrigger: trigger === "scroll" ? { trigger: el, start, once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });
      mm.add(media.reduced, () => gsap.set(el, { visibility: "visible" }));
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-tk-hide="" className={cn(className)}>
      {labelled ? (
        children
      ) : (
        <>
          <span className="sr-only">{children}</span>
          <span ref={visual} aria-hidden className="block">
            {children}
          </span>
        </>
      )}
    </Tag>
  );
}

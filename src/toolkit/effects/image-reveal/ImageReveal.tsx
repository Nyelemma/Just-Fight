"use client";
import { useRef, type ImgHTMLAttributes } from "react";
import { gsap, useGSAP, media } from "@toolkit/animations/gsap/gsap";
import { cn } from "@toolkit/lib/utils";

type Direction = "up" | "down" | "left" | "right";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "className"> & {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  direction?: Direction;
  trigger?: "scroll" | "load";
  delay?: number;
  /** Adds a gentle scroll parallax to the image after it is revealed. */
  parallax?: boolean;
};

const clipFrom: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
};

/** Clip-path wipe with a counter-scaling image: the signature agency image entrance. */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  direction = "up",
  trigger = "scroll",
  delay = 0,
  parallax = false,
  loading = "lazy",
  ...img
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = ref.current!;
      const image = wrap.querySelector("img")!;
      const mm = gsap.matchMedia();
      mm.add(media.motionOK, () => {
        const st = trigger === "scroll" ? { trigger: wrap, start: "top 85%", once: true } : undefined;
        gsap.fromTo(
          wrap,
          { clipPath: clipFrom[direction] },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", delay, scrollTrigger: st },
        );
        gsap.fromTo(image, { scale: 1.35 }, { scale: parallax ? 1.12 : 1, duration: 1.8, ease: "expo.out", delay, scrollTrigger: st });
        if (parallax) {
          gsap.fromTo(
            image,
            { yPercent: -5 },
            { yPercent: 5, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={cn("h-full w-full object-cover will-change-transform", imgClassName)}
        {...img}
      />
    </div>
  );
}

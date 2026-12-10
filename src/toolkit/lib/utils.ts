import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge class names, letting later Tailwind utilities win over earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Tags accepted by polymorphic text/layout components (`as` prop). */
export type TextTag = "div" | "p" | "span" | "h1" | "h2" | "h3" | "h4" | "blockquote" | "section" | "ul" | "ol";

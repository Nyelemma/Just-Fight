import Link from "next/link";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_4px_20px_rgba(220,38,38,0.28)] hover:bg-primary/85",
  gold: "border-2 border-gold bg-transparent text-gold hover:bg-gold/10",
  ghost: "border border-white/15 bg-white/5 text-foreground hover:bg-white/10",
};

type CtaProps = {
  href?: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
} & Omit<React.ComponentProps<"button">, "className" | "children">;

export function Cta({ href, children, variant = "primary", className, external, ...props }: CtaProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-sm h-12 px-7 font-heading text-sm font-bold uppercase tracking-[0.18em] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    className,
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...props}>
        {children}
      </button>
    );
  }
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

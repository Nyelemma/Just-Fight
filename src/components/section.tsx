import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-border bg-[linear-gradient(180deg,#120c08_0%,#0a0a0a_100%)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
        {eyebrow ? (
          <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl font-heading text-4xl font-bold uppercase tracking-[0.08em] md:text-6xl">
          {title}
        </h1>
        <div className="gold-rule mt-5" />
        {description ? (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function Section({
  id,
  className,
  children,
  tone = "default",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  tone?: "default" | "rust" | "dark";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-24",
        tone === "rust" && "rust-panel",
        tone === "dark" && "bg-black/40",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" ? "mx-auto text-center" : "")}>
      {eyebrow ? (
        <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-3xl font-bold uppercase tracking-[0.12em] text-foreground md:text-4xl">
        {title}
      </h2>
      <div className={cn("gold-rule mt-4", align === "center" ? "mx-auto" : "")} />
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

import { Cta } from "@/components/cta";
import { urls } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-heading text-6xl font-bold text-gold">404</p>
      <h1 className="mt-4 font-heading text-4xl uppercase tracking-[0.1em]">Page not found</h1>
      <p className="mt-4 text-muted-foreground">
        That page doesn&apos;t exist. Head back to the gym or jump to classes and memberships.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Cta href={urls.home}>Back home</Cta>
        <Cta href={urls.timetable} variant="gold">
          View timetable
        </Cta>
        <Cta href={urls.contact} variant="ghost">
          Contact us
        </Cta>
      </div>
    </section>
  );
}

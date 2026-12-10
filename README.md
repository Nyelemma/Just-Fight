# Just Fight — justfight.co.uk

Next.js 16 site for Just Fight, a combat & fitness gym at 221 Walton Road, Liverpool L4 4AH.

- `npm run dev`: local site
- `npm run build`: production build (deployed on Vercel, project `just-fight`)
- Content lives in `src/data/*` (classes, timetable, pricing, team) and `src/lib/site.ts`
- Enquiries and kids registrations go to Supabase. Payments go through Stripe Checkout.
- New member sign-ups are recorded in a Google Sheet and emailed to the gym. See `docs/member-signups-setup.md`.

# Give People Hope

A fundraising page builder. One cause, one page. Donations are collected on
GivePeopleHope, recorded against the appeal, and released to the verified cause.
We never take a percentage of a gift; our revenue is a fee paid by the organiser.

Working name. Domain decision is still open.

## Current state

**Design rolled across pages. No database, no live payment provider, no accounts.**

- Platform home, campaign template, browse directory, application page, trust &
  safety page and the full checkout form are built and mobile-first.
- Current visual direction: warm paper + logo green, clear "open record" layout.
- The checkout form validates amount, donor name, receipt email, anonymous giving,
  a public message and an optional platform tip, and shows a live total and a
  review step. Submit stops honestly at "payment is not connected".
- All invented campaigns are marked `demo: true` in `src/lib/campaigns.ts`, which
  renders the "Sample/Demo" label. Do not remove the flag on invented numbers.
- Verification and application processing are manual processes described in the
  UI, not automated features.
- Photography lives in `public/images/` with a rules file and credit register.
  Read `public/images/CREDITS.md` before adding a file.

## Key product decisions (current)

- Donations collected in-house on GivePeopleHope (no outgoing outside checkout).
- Donors outside Nigeria first; **no Nigeria donations yet**.
- No percentage taken from donations.
- No crypto.
- Real checkout UX exists, but payment provider is not connected.

## Run it

```bash
npm install
npm run dev
```

Runs on **http://localhost:3001** on purpose, so it never fights another Next.js
dev server on 3000.

```bash
npm run type-check
npm run build
npm run start
```

**Stop the dev server before `npm run build`.** Both write to `.next`, and running
them together can produce fake errors. Verify during development with `npm run type-check`
and the dev server.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind v4, tokens in `src/app/globals.css`
- Fraunces (display) + Inter (UI) via `next/font`
- No runtime dependencies beyond React/Next (plus motion)

## Layout

```
src/
  app/
    page.tsx                    platform home
    c/[slug]/page.tsx           campaign template
    c/[slug]/donate/page.tsx    checkout wrapper
    browse/page.tsx             directory
    apply/page.tsx              application
    safety/page.tsx             trust & safety
  components/                   small focused UI components
  lib/                          campaign/site/money helpers
public/images/                  illustrative photos + CREDITS.md
```

## Supabase keys (current app)

See `SUPABASE_KEYS.md` for the key map and `AUTH_SETUP.md` for sign-up/login, OAuth providers, and admin allowlist setup. The app now uses Supabase Auth in the browser plus server-only writes.

1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Put these in `.env.local` (never commit it):
   - `NEXT_PUBLIC_SUPABASE_URL` = your project URL
   - `SUPABASE_SECRET_KEY` = the new `sb_secret_...` key
   - `ADMIN_REVIEW_TOKEN` = your own local admin token
3. Restart the dev server after changing `.env.local`.

Key names:
- New `sb_publishable_...` = public/anon replacement. Safe in browser, now used for auth sessions.
- New `sb_secret_...` = service-role replacement. Server only. Use this now.
- Legacy `anon` / `service_role` still work. Legacy names are accepted by the app as fallbacks.

If a secret key was ever put in a `NEXT_PUBLIC_*` variable, remove it and rotate that key in Supabase.
Never paste keys into chat, code, URLs, or docs.

## Next

1. Run `supabase/auth.sql` and set `ADMIN_EMAILS`; enable Email/Google/Facebook/X providers in Supabase (see `AUTH_SETUP.md`).
2. User visual QA on http://localhost:3001, especially the SVG-heavy sign-up/login pages and mobile.
3. Connect international payment provider (test keys in `.env.local`) and wire real receipts/records.
4. Legal/compliance pass (terms/privacy/refunds/payout policy) before live money.

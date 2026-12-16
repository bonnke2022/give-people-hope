# Give People Hope

A fundraising page builder. One cause, one page. Donations are collected here on
GivePeopleHope, recorded against the appeal, and released to the cause. We never
take a percentage of a gift; our revenue is a fee paid by the organiser.

Working name. Domain decision is still open.

## Current state

**Template with demo content. No database, no payment provider, no accounts.**

- Platform home, campaign template, browse directory, application page, trust &
  safety page and the full checkout form are built and mobile-first.
- The checkout form validates amount, donor name, receipt email, anonymous giving,
  a public message and an optional platform tip, and shows a live total and a
  review step. Submit stops honestly at "payment is not connected".
- All invented campaigns are marked `demo: true` in `src/lib/campaigns.ts`, which
  renders the "Demo" badge. Do not remove the flag on invented numbers.
- Verification and application processing are manual processes described in the
  UI, not automated features.
- Photography lives in `public/images/` with a rules file and credit register.
  Read `public/images/CREDITS.md` before adding a file.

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
them together produces fake errors like `Cannot find module for page: /_document`.
Verify during development with the dev server, not with a build.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind v4, tokens in `src/app/globals.css`
- Fraunces (display) + Inter (UI) via `next/font`
- No runtime dependencies beyond React/Next

## Layout

```
src/
  app/
    page.tsx                    platform home (hero, featured, all causes, how it works)
    c/[slug]/page.tsx           campaign template (every campaign has one address)
    c/[slug]/donate/page.tsx    checkout — thin wrapper, form lives in components
    browse/page.tsx             directory
    apply/page.tsx              organiser application and requirements
    safety/page.tsx             trust & safety policy
    opengraph-image.tsx         WhatsApp/social preview card
  components/
    home/                       platform home sections
    campaign/                   campaign media slot (photo or illustration)
    donation/                   checkout card, amount picker, donor details, form
    art/                        illustrated fallback scenes
    layout, campaign views, cards, donation card, header, footer
  lib/
    campaigns.ts                demo campaign data + helpers
    money.ts                    formatting and progress maths
    site.ts                     name, URL, contact mailboxes (single source)
```

## Decisions already made

- **Payment route B — merchant of record first.** A provider such as Donorbox or
  Givebutter runs the checkout and handles global cards, receipts and compliance.
  Migrate to a foreign entity + Stripe Connect only when volume pays for it.
- **Curated launch.** Fundraisers apply, a person verifies, then the page is
  published. No open self-serve publishing in v1.
- **NGN is not the limit.** The page template is currency-aware; the provider
  decides which methods and currencies are available per cause.
- **No crypto.** No wallets, no token, no payouts.
- **No cut of donations.** Setup fee + monthly hosting, paid by the organiser.

## Before this can take real money

1. Pick the processor (Donorbox vs Givebutter) and confirm their hosted-checkout
   embed and fee model. Replace the disabled button in
   `src/app/c/[slug]/donate/page.tsx` with the real checkout.
2. Replace the placeholder mailboxes in `src/lib/site.ts` and register the domain.
3. Add a database for campaigns and applications (Supabase is the current
   default), plus auth for organisers.
4. Build the admin verification queue: application → documents → approval.
5. Set `NEXT_PUBLIC_SITE_URL` to the real deployed URL so canonicals and the
   WhatsApp preview are correct.
6. Deploy on infrastructure you control (Vercel), with a build check before every
   push.

## Not built yet

- Fundraiser accounts and dashboards
- Application form persistence (currently a mailto)
- Admin verification queue
- Real campaign photography (the current artwork is a brand illustration)
- Analytics and conversion tracking
- Multiple languages / currencies beyond the template's currency switch
"# give-people-hope" 

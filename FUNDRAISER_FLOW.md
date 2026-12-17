# GivePeopleHope fundraiser flow (v1 working plan)

Status: **working plan**. The v2 schema has been applied; the staged organiser application is built. Admin review packet and payments are not built yet.
Last decided: 2026-12-17.

## Core decision

GivePeopleHope is global, but it is being built from Nigeria. Donors come first from outside Nigeria for now. **No Nigeria donation rail yet. No crypto. No outside checkout links. No percentage taken from donations.**

The platform uses a **review-gated launch model** (closest fit: Indiegogo's submit/review/approve flow, with DonorsChoose-style screening discipline and GoFundMe-style organiser-friendly field order). A cause is checked by a person before it goes public.

## Why signup/login exists

Accounts are for **fundraiser organisers**, not donors.

- Donors can browse and should be able to donate without an account (when payments are wired).
- Organisers must sign in to start, save, submit, and track a fundraiser application.
- Reason: the application is long, needs follow-up/status, and documents/payout details must be tied to a real owner with an audit trail.

Signup stays light (who owns the account): name, email, password/social sign-in. Fundraiser details do **not** go in signup.

## Application stages (built)

1. **Who is this for?** Individual / someone else / organisation-community; organiser identity/contact; country/city; relationship to beneficiary.
2. **The cause.** Category, title, short summary, full story, what funds will pay for, target amount + currency, deadline/urgency.
3. **Proof.** Category-appropriate documents, public links, beneficiary consent when needed.
4. **Images.** Real/approved images only (no stock/random internet photos as real people), caption/alt text, permission/consent confirmation.
5. **Payout intent.** Who receives funds, country/currency, individual/organisation. **No raw bank account numbers stored in our app DB.** Actual payout/KYC happens later through the payment provider's secure flow.
6. **Review and submit.** Preview, truth/rights/review agreements, submit.

## Data shape (applied)

The migration lives at `supabase/applications_v2.sql` and has been run in Supabase. It is additive only. It keeps the simple application form/status UI working while adding:

- `draft_data` JSON for staged saves.
- Organiser/relationship, cause, proof/consent, and payout-intent fields.
- Admin checklist fields, decision/reviewer notes, and timestamps.
- `application_assets` metadata for later image/document uploads.
- `application_review_events` for status history.
- Expanded status constraint: legacy `new`/`reviewing` plus `draft`, `submitted`, `needs_info`, `approved`, `declined`, `published`, `paused`.

It deliberately does **not** store bank account numbers, IDs, sort codes, IBANs, card data, or create a storage bucket. Those belong in later provider/storage steps.

## Admin review packet

Admin review needs more than a form dump:

- Application answers, documents, images.
- Photo consent status.
- Checklist: organiser identity, relationship/beneficiary, cause/proof, amount/currency, image rights/consent, payout owner intent.
- Internal notes.
- Status history.
- Reviewer and timestamps.

Statuses (target): `draft`, `submitted`, `needs_info`, `approved`, `declined`, `published`, `paused`.
Only admin moves `approved -> published`.

## Launch categories (suggested first set)

Medical, education, clean water, emergency, community. (Confirm before building category-specific proof rules.)

## Practical constraint

"Global" means the product/cause model is global. Actual payout support depends on the payment provider's supported countries/currencies and compliance requirements. Building from Nigeria does not make Nigeria the first donation/payout rail.

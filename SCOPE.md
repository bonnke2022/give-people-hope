# GivePeopleHope - v1 Scope

> Working name. Domain decision is open.
> Status: **design rolled across pages; backend not started.** No database, no live payments, no accounts yet.
> Last decision pass: 2026-12-16.

---

## 1. What this is

A curated fundraising platform, launched as a page builder.

- One **flagship appeal** can lead the site and bring the audience.
- A **curated directory** of smaller causes sits beside it.
- Every campaign is **applied for, verified by a person, then published**. No open
  self-serve publishing in v1.
- Donations are **collected on GivePeopleHope** (in-house checkout) and recorded to the appeal.
  Nothing sends donors to a outside checkout page.

We are deliberately **not GoFundMe**. v1 is a small, trusted studio/product: build clear pages,
verify causes, collect gifts, and show honest progress/updates.

The ambition is global. Donors anywhere should be able to give. v1 focuses on **donors outside
Nigeria first** (no Nigeria donation rail yet). Fundraisers/causes can be in supported locations,
taken one verified cause at a time.

---

## 2. Money path (current product decision)

```
Donor -> GivePeopleHope checkout -> recorded to the appeal -> released to the verified cause
```

- Donations are collected on GivePeopleHope.
- No outgoing outside checkout link for the donor.
- We do **not** take a percentage of donations.
- Receipts are emailed after payment (once payments are connected).
- International/outside donors first; **no Nigeria donations yet**.
- Payment provider / merchant-of-record choice is still open (must support international donors;
  non-Nigeria focus for now). No crypto.

**Open compliance/ops decisions (before live money):** provider choice, payout/release process,
refund/chargeback handling, KYC/AML requirements, supported countries/currencies, and terms/privacy.

---

## 3. Who pays us, and for what

| Customer | Pays | For |
|---|---|---|
| The cause / campaign owner | Setup fee | Page built, copy shaped, photos placed, verification, launch |
| The cause / campaign owner | Monthly | Hosting, edits, updates, support |

Donors never pay us a platform cut. No percentage taken from gifts.

---

## 4. v1 - what ships

- A flagship campaign page and campaign template.
- A directory of verified causes with category filters.
- An application and verification process, run by a person (form + email/call + documents).
- One campaign page template, mobile-first, fast on a weak connection.
- Hero: who, what, how much needed, how much raised.
- Story, a line-by-line budget, an accountable organiser, public updates.
- Donate: preset amounts and a custom amount, in-house checkout.
- Receipt after payment.
- WhatsApp-first sharing with a real preview image.
- Content edited by us. No organiser dashboard in v1.

## 5. v1 - deliberately excluded

- Open registration and instant publishing
- Organiser dashboards and self-editing
- Donor accounts, saved cards, recurring giving (later)
- Crypto wallets, tokens or payouts of any kind
- Nigeria donation rail (for now)
- Taking a percentage of donations

## 6. Working rules

- Demo/sample figures are labeled; never presented as real.
- Photos are illustrative unless they are the cause's own approved images.
- No fake urgency, no invented live totals.
- Respect `prefers-reduced-motion`.
- Keep code in small, focused components.

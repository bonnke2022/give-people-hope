# GivePeopleHope — v1 Scope

> Working name. Domain decision is open (see §7).
> Status: **building the page template.** No database, no payments, no accounts yet.
> Last decision pass: 2026-12-12.

---

## 1. What this is

A curated fundraising platform, launched as a page builder.

- One **flagship campaign** leads the site and brings the audience.
- A **curated directory** of smaller causes sits beside it.
- Every campaign is **applied for, verified by a person, then published**. No open
  self-serve publishing in v1.
- Each page collects donations through **the cause's own payment provider**, and the
  money settles in **the cause's own bank account**. We never hold it.

We are deliberately **not GoFundMe**. GoFundMe is a money handler: it collects, holds,
verifies and pays out, with a licence and a fraud team. v1 is a studio with a product.
The platform is a later business, not this one.

The ambition is global. Donors anywhere should be able to give; fundraisers should be
able to receive. v1 solves the donor side with a merchant-of-record provider and takes
the fundraiser side one verified cause at a time.

---

## 2. Money path (the whole legal argument)

```
Donor ──card / wallet / local method──▶ Merchant-of-record processor
                                              │  (seller of record, receipts, compliance)
                                              ▼
                                   Cause's own bank account
```

- We are not the merchant of record.
- We do not perform KYC on donors.
- We do not carry chargebacks, refunds or disputes.
- We do not need a payment, e-money or VASP licence for this version.
- **Money must never enter an account we control.** The moment it does, every
  paragraph above stops being true.

What we charge for: **building the page** (setup fee) and **hosting it** (monthly).
We do **not** take a percentage of donations.

---

## 3. Who pays us, and for what

| Customer | Pays | For |
|---|---|---|
| The cause / campaign owner | Setup fee | Page built, copy shaped, photos placed, checkout wired |
| The cause / campaign owner | Monthly | Hosting, edits, uptime |

Donors never pay us anything. No platform fee line on the receipt.

---

## 4. v1 — what ships

- A flagship campaign page built to the standard of `src/app/page.tsx`.
- A directory of verified causes with category filters.
- An application and verification process, run by a person (email + call + documents).
- One campaign page template, currency-aware, mobile-first, fast on a weak connection.
- Hero: who, what, how much needed, how much raised, donors, days left.
- Story, a line-by-line budget, an accountable organiser, public updates.
- Donate: preset amounts and a custom amount, handed to the processor's checkout.
- Instant receipt from the processor.
- WhatsApp-first sharing with a real preview image.
- Content edited by us. No organiser dashboard in v1.

## 5. v1 — deliberately excluded

- Open registration and instant publishing
- Organiser dashboards and self-editing
- Donor accounts, saved cards, recurring giving
- Crypto wallets, tokens or payouts of any kind
- Tax receipts and charity-registration claims
- Automated payouts or money custody
- Multi-tenant white-label
- Analytics dashboards and leaderboards

Each of these is real. Each of them is a reason the first version never ships.

---

## 6. Payments (decided)

- **Route:** merchant-of-record donation provider (Donorbox or Givebutter) embedded in
  our pages. They are the seller of record and handle global cards, currencies,
  receipts and compliance.
- **Later:** a foreign entity + Stripe Connect when volume justifies the cost and the
  underwriting risk. Not now.
- **Currency:** as supported by the provider. The template is currency-aware; no
  NGN-only limit.
- **Methods:** card, bank transfer, Apple Pay and Google Pay where available, plus
  local methods the provider supports.
- **Crypto:** no. Licensing, AML exposure, and no donor demand that justifies it.
- **Custody:** none. Donations settle in the cause's account, not ours.

---

## 7. Name and domain

| Domain | Status |
|---|---|
| `givepeoplehope.com` | Taken; parked for sale at a premium |
| `givepeoplehope.org` | **Available** at normal price |
| `givehope.com`, `peoplehope.com` | Taken; parked on marketplaces |

Decision: keep the name and take the `.org`, or choose a shorter name and get a cheap
`.com`. Do not pay a domain parker before there is revenue.

Note: "Give People Hope" reads like a registered charity. If kept, use it as the
promise, with the platform name above it, and never imply a registration we do not have.

---

## 8. Blockers that are not code

1. **No first paid cause.** The project is a template until one named organisation
   says yes. The flagship can be a real cause we build for free to prove the model.
2. **No processor account chosen.** Donorbox vs Givebutter — pick one and confirm the
   hosted-checkout embed, fee model and payout rules for Nigerian causes.
3. **No domain or mailbox.** Needed for a real report address and a credible receipt.
4. **No registered business.** Needed to invoice a client properly. Not needed to
   build or deploy a page, and not needed to receive donations (the cause's account
   does that).

---

## 9. The test for success

> In two weeks: one real cause, one live page, at least one real donation that reached
> a real bank account, and one organiser who says they would recommend it.

If that happens, this is a business. If it does not, we learned the most expensive
lesson in fundraising for the price of a domain.

---

## 10. Open questions

- [ ] Flagship cause: who? (A real one, built free, is the best proof.)
- [ ] First paid client: who?
- [ ] Name: keep "GivePeopleHope" + `.org`, or shorten?
- [ ] Processor: Donorbox or Givebutter? What do they charge a Nigerian cause?
- [ ] Setup fee and monthly figure.
- [ ] Do we put our mark ("Built by …") in the footer, or stay invisible?
- [ ] Who runs verification when it is more than a handful of applications a week?

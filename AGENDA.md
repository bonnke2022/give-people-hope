# GivePeopleHope agenda

Working notes for later. Build in small passes; keep the site calm, trustworthy, and fast.

## Visual warmth / “life” pass (planned)

Goal: make the site feel more human and hopeful without hurting trust.

- [x] **Cute/hopeful photo carousel** (GoFundMe-style inspiration) — now a slow circular orbit with a center mark, not a straight strip. Needs your approved kid/dog/other cute photos later.
  - Use real/approved or clearly *illustrative* atmosphere photos (kids, community, animals, everyday kindness).
  - Never present stock/atmosphere photos as a specific cause’s beneficiaries/survivors.
  - Slow, swipeable, pausable; no aggressive autoplay. Respect `prefers-reduced-motion`.
  - Add credits/rules in `public/images/CREDITS.md` for every image.

- [x] **Bento image sections** — first version added on home with existing illustrative photos; needs approved imagery later.
  - Use in a few deliberate spots (home atmosphere band, browse/apply/story sections), not everywhere.
  - Mix sizes/shapes for rhythm; keep copy/CTA clear.

- [x] **Decorative SVG accents** — home hero has 6 larger multi-color SVGs plus 2 faint top accents near the headline. Secondary pages use different mixes: browse (paw/bird/leaf/sparkle/star), apply (smile/sprout/heart/star/sparkle), safety (shield/heart/star/leaf/shield), campaign (paw/sparkle/bird/heart), checkout (shield/smile/heart/sparkle). Top accents sit in the headline whitespace, not over letters. No GSAP; `monochrome` toggle is ready.
  - Small, tasteful shapes (hearts, sprinkles, arcs, doodles) placed intentionally.
  - Prefer fixed/subtle; if animated, use calm Motion/CSS only and respect `prefers-reduced-motion`.
  - No GSAP unless there’s a clear need (keep bundle/complexity low).
  - Must not distract from donate CTA, form inputs, or readability.

- [x] **UI icons + route states** — sign-in buttons pair brand SVGs (Google/Facebook/X) with labels; arrow icons on auth/not-found links. `not-found.tsx` and `loading.tsx` are standalone pages with no header/footer; loader uses the logo plus a brand-green progress bar (reduced-motion safe), inspired by cssloader.com. Site pages moved into an `(site)` route group so global shell stays off these two states.

- [x] **Mobile correction pass** — admin sidebar now uses an accessible hamburger drawer below `lg` (focus, Escape, backdrop, route-close), not a horizontal scrolling strip. Fixed the circular atmosphere carousel so it no longer forces horizontal scroll at 320px.

## Photo/content rules (do not skip)

- Get rights/consent for identifiable people (especially children). Avoid using children’s photos to imply they are beneficiaries unless real, approved, and consented.
- Stock/cute photos = atmosphere only, labeled where appropriate.
- Optimize with `next/image`, proper sizes, lazy loading.
- Write meaningful alt text; decorative SVGs get `aria-hidden="true"`.

## Fundraiser application flow (one step at a time)

Decision recorded in `FUNDRAISER_FLOW.md`: global product, built from Nigeria; donors outside Nigeria first; no Nigeria donation rail yet; no crypto. Login/signup stays light (account owner only). Fundraiser creation is a separate staged application behind login; donors never need accounts.

- [x] **Step 1 — record the flow**. Added `FUNDRAISER_FLOW.md` with the agreed review-gated model, account rule, staged application fields, admin review packet, and statuses.
- [x] **Site header hamburger** — added a menu button to the normal site navbar with site links plus account info/links (My account, Admin panel if allowed, sign in/signup when signed out, sign out when signed in). Outside-click, Escape, and route-change close; verified no console errors.
- [x] **Step 2 — data shape planned**. Added `supabase/applications_v2.sql` (NOT RUN): additive columns for staged drafts, organiser/cause/proof/payout-intent, admin checklist/notes, status history, and asset metadata. Keeps old statuses so current UI still works. No raw bank/ID/card data. Documented in `FUNDRAISER_FLOW.md`.
- [ ] **Run Step 2 SQL when ready** — you review/run `supabase/applications_v2.sql` in Supabase; do not run it blindly. I have not touched your database.
- [ ] **Step 3 — staged organiser application**. After the SQL is applied, rebuild `/apply` into a saved, multi-step fundraiser application (not signup). Keep it behind login; keep components small.
- [ ] **Step 4 — admin review packet**. Upgrade admin application view from form dump to review checklist/notes/status history.
- [ ] **Step 5 — photo/proof uploads**. Add consented image/document handling only after storage rules are decided.

## Backend/product next (from current plan)

- [ ] QA rolled design on mobile + desktop (home, browse, campaign, donate, apply, safety).
- [x] Connect Supabase (`.env.local`, ran `supabase/schema.sql`) and test application save + admin review. Fixed an email-validator bug found in testing; test row cleaned up.
- [x] Application status updates (new/reviewing/approved/declined) in the admin queue.
- [x] Supabase Auth: organiser sign-up/login (email + Google/Facebook/X), `/account` user area, separate `/admin` dashboard shell with its own sidebar/topbar (no site navbar/footer), real overview statistics/charts, and email allowlist. OAuth buttons need providers enabled in Supabase; Instagram not supported. Run `supabase/auth.sql` and set `ADMIN_EMAILS` (see `AUTH_SETUP.md`).
- [ ] Choose/connect international payment provider (outside Nigeria first; no Nigeria rail yet; no crypto).
- [ ] Wire real donation records/receipts.
- [ ] Legal/compliance before live money: terms/privacy, payout/release flow, refunds/chargebacks, KYC/AML, supported countries/currencies.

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

## Backend/product next (from current plan)

- [ ] QA rolled design on mobile + desktop (home, browse, campaign, donate, apply, safety).
- [x] Connect Supabase (`.env.local`, ran `supabase/schema.sql`) and test application save + admin review. Fixed an email-validator bug found in testing; test row cleaned up.
- [x] Application status updates (new/reviewing/approved/declined) in the admin queue.
- [x] Supabase Auth: organiser sign-up/login (email + Google/Facebook/X), `/account` user area, separate `/admin` dashboard shell with its own sidebar/topbar (no site navbar/footer), real overview statistics/charts, and email allowlist. OAuth buttons need providers enabled in Supabase; Instagram not supported. Run `supabase/auth.sql` and set `ADMIN_EMAILS` (see `AUTH_SETUP.md`).
- [ ] Choose/connect international payment provider (outside Nigeria first; no Nigeria rail yet; no crypto).
- [ ] Wire real donation records/receipts.
- [ ] Legal/compliance before live money: terms/privacy, payout/release flow, refunds/chargebacks, KYC/AML, supported countries/currencies.

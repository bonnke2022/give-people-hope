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
- [x] **Mobile x-scrollbar fixed** — two separate causes. (1) The header row (logo text + Browse + Donate + hamburger) was ~439px wide and overflowed phones below ~440px: removed the redundant mobile "Browse" link and tightened the gap; removed negative offsets on mobile decorative shapes; `overflow-x: clip` on `html` as a safety net (sticky header and vertical scrolling verified). (2) The real "swipe right into empty space" cause: the rotating `.orbit-ring` in `HomeAtmosphere` is an invisible square whose bounding box grows from 320px to ~453px as it rotates toward 45°, creating up to 46px of scrollable blank space. Added `overflow-hidden` to the orbit container and a slightly smaller orbit radius below 360px so no photo is clipped. Verified with a true narrow-viewport test: **zero document overflow and zero clipped photos at 320/375/390/430/640/768/1024px through a full rotation**. Type-check passes, no console errors on a fresh load.
- [x] **Site menu is now a full-height side sheet** — replaced the small dropdown with a right-hand sheet covering 78% of the viewport width and the full screen height, with backdrop, close button, Escape, focus return, and route-change close. Rendered through a portal to `document.body` because the sticky header's backdrop-blur created a containing block that capped `position: fixed` at header height. Verified at 1000px and a real 375px phone viewport.
- [x] **Hamburger hidden on large screens** — the menu button and sheet are `lg:hidden`; the full nav is used from 1024px up. Added desktop-only header links so account access is not lost: My account + Admin (when signed in) or Sign in (when signed out). Sheet also closes on resize to `lg`. Verified at 1024/1200/1440px: button hidden, nav + account link visible, no overflow; 375px: button visible, duplicate desktop link hidden.
- [x] **Step 2 — data shape planned**. Added `supabase/applications_v2.sql`: additive columns for staged drafts, organiser/cause/proof/payout-intent, admin checklist/notes, status history, and asset metadata. Keeps old statuses so current UI still works. No raw bank/ID/card data. Documented in `FUNDRAISER_FLOW.md`.
- [x] **Step 2 SQL applied** — you ran `supabase/applications_v2.sql` in Supabase successfully (no rows returned expected). Database now has the staged-flow columns, checklist, review events, and asset metadata. No raw bank/ID/card data.
- [x] **Header decluttered** — removed "Start a fundraiser" from the desktop header. The full nav now reads: logo/name, Browse causes, How it works, Trust & safety, then Sign in and Donate. The CTA still lives in the home hero, the footer and the mobile sheet, and `/apply` stays directly reachable.
- [x] **Account avatar** — the desktop "My account" text link is now a 40px circular initials chip (Google-style), linking to `/account`, with an accessible label and name tooltip. Initials come from `user_metadata.full_name`, falling back to the email. Hidden below `lg`; the mobile sheet still lists "My account" as text. Verified 40×40 at 1024/1200/1440px, hidden at 375px, with correct initials for full name, single name and email-only cases.
- [x] **Step 3 — staged organiser application**. Rebuilt `/apply` behind login as a six-stage saved application: Who it is for → The cause → Proof → Images → Payout intent → Review. Small stage components, one shared field set and one shared validator used by browser and API. `GET /api/applications` restores the latest draft; `POST` saves a draft or submits with `submitted_at`. Normalises answers into the v2 columns and keeps the full draft in `draft_data`, including two-line proof links as JSON. No bank/ID/card data. Old admin/account views stay working: added a shared status list (`new/reviewing/draft/submitted/needs_info/approved/declined/published/paused`), expanded the admin status control and dashboard bars, and made "Needs review" count new + submitted + needs info. Verified all six stages, per-stage validation, review summary, draft save and submit calls in a temporary preview route (deleted after testing); no app console errors. Type-check passes. **Live save/submit with a real signed-in account is still to be confirmed by you.** The apply hero CTA now jumps to the form instead of opening an email.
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

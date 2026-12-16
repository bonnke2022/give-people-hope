# Auth and admin setup

No secret values belong in this file. Keep them in Supabase dashboard or `.env.local`.

## 1. Database

In Supabase SQL editor, run:

1. `supabase/schema.sql` (already done)
2. `supabase/auth.sql` (new — adds `user_id` and row-level access)

## 2. Environment

In `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
ADMIN_EMAILS=you@example.com,second-admin@example.com
```

- The **publishable** key is now required — browser auth uses it.
- The **secret** key stays server-only.
- `ADMIN_EMAILS` must exactly match the email each admin signs in with.
- The old `ADMIN_REVIEW_TOKEN` is no longer used.

Restart the dev server after changing `.env.local`.

## 3. Supabase Auth dashboard

In **Authentication → Providers**:

- **Email**: enable it. Decide whether to require email confirmation.
- **Google**: enable, add your Google OAuth client ID/secret in Supabase.
- **Facebook**: enable, add your Facebook app credentials in Supabase.
- **Twitter / X**: enable the X/Twitter (OAuth 2.0) provider with your app credentials.

OAuth app credentials go in the **Supabase dashboard**, not in `.env.local`.

In **Authentication → URL Configuration**:

- Site URL: `http://localhost:3001`
- Redirect URLs: `http://localhost:3001/auth/callback`
- Add the same paths for your production domain later.

Why no Instagram: Supabase has no direct Instagram provider, and Instagram login does
not give a fundraising account anything useful. Use Google, Facebook, or X instead.

## 4. Pages and sections

| Path | Who | Purpose |
| --- | --- | --- |
| `/signup` | anyone | Organiser account creation |
| `/login` | anyone | Sign in |
| `/apply` | signed-in organisers | Application form; saved with your user ID |
| `/account` | signed-in organisers | Your applications and review status |
| `/admin` | `ADMIN_EMAILS` only | Review dashboard with real statistics and charts |
| `/admin/applications` | `ADMIN_EMAILS` only | Review queue with status controls |
| `/admin/individuals` | `ADMIN_EMAILS` only | Signed-up accounts and confirmation status |
| `/admin/broadcast` | `ADMIN_EMAILS` only | Planned organiser messaging; not connected yet |
| `/admin/donations` | `ADMIN_EMAILS` only | Planned in-house donation records; not connected yet |
| `/admin/settings` | `ADMIN_EMAILS` only | Connection/access status without secret values |

The admin area has its own responsive sidebar/topbar (hamburger drawer on mobile) and
does **not** use the site navbar or footer. Non-admins are redirected away from
`/admin`. Signed-out users are redirected to `/login?next=...`.

## 5. Test order

1. Restart dev server.
2. Sign up at `/signup` (or sign in with Google/Facebook/X once providers are enabled).
3. Submit `/apply`; confirm the row appears in Supabase with your `user_id`.
4. Open `/account`; confirm you see that application.
5. Sign in with an email in `ADMIN_EMAILS`; open `/admin/applications` and change a status.
6. Confirm a non-admin email cannot open `/admin`.

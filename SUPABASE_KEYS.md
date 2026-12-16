# Supabase keys — plain-English cheat sheet

No key values belong in this file. Never paste keys into chat, code, URLs, or commits.

## The only idea that matters

Supabase keys come in two "generations" and two "levels".

### Two generations

| Generation | Public key | Server key | Status |
| --- | --- | --- | --- |
| **New** | `sb_publishable_...` | `sb_secret_...` | Recommended |
| **Legacy** | `anon` (long JWT, often starts `eyJ...`) | `service_role` (long JWT, often starts `eyJ...`) | Still works, deprecated |

### Two levels

| Level | Meaning | Safe in browser? | Our variable |
| --- | --- | --- | --- |
| **Publishable / anon** | Identifies the project. Row Level Security still applies. | Yes | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (legacy: `NEXT_PUBLIC_SUPABASE_ANON_KEY`) |
| **Secret / service_role** | Bypasses Row Level Security. Full database access. | **No** | `SUPABASE_SECRET_KEY` (legacy fallback: `SUPABASE_SERVICE_ROLE_KEY`) |

Publishable = front-door key. Secret = master key.

## Why you saw the same thing twice

- **Connect dialog** is a shortcut. It shows the project URL + the publishable key formatted for your framework.
- **Settings → API Keys** is the full key list. That is where the secret key lives.

The publishable key in Connect and the publishable key in API Keys are the **same key**, not two different keys.

The **Legacy** tab is just the older versions. Supabase is deprecating them, so prefer the new ones.

## What this app needs right now

The app now uses Supabase Auth in the browser, so both keys are needed. Put this in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
ADMIN_EMAILS=you@example.com
```

The publishable key is safe in the browser (used for sign-in sessions). The secret key stays server-only (used to save applications and run the admin queue).

Legacy fallback, only if you don't want to use the new key:

```bash
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # old service_role JWT
```

Do **not** put `sb_secret_...` or `service_role` in any `NEXT_PUBLIC_*` variable. Anything with `NEXT_PUBLIC_` can be exposed to the browser.

## If you used the legacy section

| You found | Put it in |
| --- | --- |
| `anon` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` (safe, but not needed yet) |
| `service_role` | `SUPABASE_SERVICE_ROLE_KEY` (server-only) |

Better: use the new `sb_publishable_...` and `sb_secret_...` instead.

## Admin access (replaced the old token gate)

`ADMIN_REVIEW_TOKEN` is no longer used. Admin access now requires signing in with a
Supabase Auth account whose email is listed in `ADMIN_EMAILS` in `.env.local`:

```bash
ADMIN_EMAILS=you@example.com,second-admin@example.com
```

Then open `/admin` or `/admin/applications` while signed in as that email.
See `AUTH_SETUP.md` for the full auth setup.

## Mistake check

- Secret key accidentally in `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`? Remove that line and rotate the key in Supabase.
- Secret key in `SUPABASE_SECRET_KEY`? Correct.
- Publishable key in `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`? Correct.
- Publishable key in `SUPABASE_SECRET_KEY`? Wrong — the form will fail to write because RLS blocks it.

After changing `.env.local`, restart the dev server, then test `/apply`.

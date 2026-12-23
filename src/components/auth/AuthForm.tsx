'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { ArrowRightIcon } from '@/components/icons/UiIcons'
import { FacebookIcon, GoogleIcon, XIcon } from './SocialIcons'

type Provider = 'google' | 'facebook' | 'twitter'

type Props = {
  mode: 'login' | 'signup'
  next?: string
  notice?: string
}

function safeNext(value?: string) {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : '/account'
}

function friendlyError(message: string) {
  if (/invalid login credentials/i.test(message)) return 'Email or password is incorrect.'
  if (/already registered/i.test(message)) return 'That email already has an account. Try signing in.'
  if (/provider.*not enabled|unsupported provider/i.test(message)) {
    return 'That sign-in option is not enabled yet.'
  }
  if (/email not confirmed/i.test(message)) return 'Please confirm your email first, then sign in.'
  return message
}

export function AuthForm({ mode, next, notice }: Props) {
  const router = useRouter()
  const destination = safeNext(next)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const field =
    'mt-1 w-full rounded-xl border border-rule bg-paper px-3.5 py-3 text-sm text-ink outline-none transition focus:border-green/40 focus:ring-2 focus:ring-green/10'
  const label = 'text-sm font-medium text-ink'

  function callbackUrl() {
    return `${window.location.origin}/auth/callback?next=${encodeURIComponent(destination)}`
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const supabase = createClient()
    if (!supabase) {
      setError('Sign-in is not connected yet.')
      return
    }
    setBusy(true)
    setError('')
    try {
      if (mode === 'signup') {
        const { data, error: signupError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: callbackUrl(),
          },
        })
        if (signupError) {
          const msg = friendlyError(signupError.message)
          setError(msg)
          toast.error(msg)
          return
        }
        if (!data.session) {
          setSent(true)
          toast.success('Check your email to confirm your account.')
          return
        }
        toast.success('Account created.')
      } else {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (loginError) {
          const msg = friendlyError(loginError.message)
          setError(msg)
          toast.error(msg)
          return
        }
        toast.success('Signed in.')
      }
      router.push(destination)
      router.refresh()
    } catch {
      const msg = 'Network error. Please try again.'
      setError(msg)
      toast.error(msg)
    } finally {
      setBusy(false)
    }
  }

  async function social(provider: Provider) {
    const supabase = createClient()
    if (!supabase) {
      setError('Sign-in is not connected yet.')
      return
    }
    setBusy(true)
    setError('')
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: callbackUrl() },
    })
    if (oauthError) {
      const msg = friendlyError(oauthError.message)
      setError(msg)
      toast.error(msg)
      setBusy(false)
    }
  }

  if (sent) {
    return (
      <div className="card p-6 sm:p-7">
        <p className="eyebrow">Check your inbox</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-ink">
          Confirm your email to continue.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We sent a confirmation link to <span className="text-ink">{email}</span>. Open it
          to finish setting up your organiser account.
        </p>
      </div>
    )
  }

  return (
    <div className="card p-6 sm:p-7">
      <p className="eyebrow">{mode === 'signup' ? 'Organiser account' : 'Welcome back'}</p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-ink">
        {mode === 'signup' ? 'Create your account' : 'Sign in to Give People Hope'}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {mode === 'signup'
          ? 'Apply for a page, then track where your application stands.'
          : 'Your applications and review updates, in one place.'}
      </p>

      {notice === 'admin_only' && (
        <p className="mt-4 rounded-xl border border-rule bg-sand/50 px-4 py-3 text-sm text-muted">
          That area is for the review team only.
        </p>
      )}

      <div className="mt-6 grid gap-2">
        <button
          type="button"
          className="btn btn-ghost w-full justify-center"
          onClick={() => social('google')}
          disabled={busy}
        >
          <GoogleIcon />
          <span>Continue with Google</span>
        </button>
        <button
          type="button"
          className="btn btn-ghost w-full justify-center"
          onClick={() => social('facebook')}
          disabled={busy}
        >
          <FacebookIcon />
          <span>Continue with Facebook</span>
        </button>
        <button
          type="button"
          className="btn btn-ghost w-full justify-center"
          onClick={() => social('twitter')}
          disabled={busy}
        >
          <XIcon />
          <span>Continue with X / Twitter</span>
        </button>
        <p className="mt-1 text-center text-xs text-muted">
          Instagram sign-in is not supported yet.
        </p>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-rule" />
        <span>or use email</span>
        <span className="h-px flex-1 bg-rule" />
      </div>

      <form onSubmit={submit} className="grid gap-4" noValidate>
        {mode === 'signup' && (
          <div>
            <label className={label} htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              className={field}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>
        )}
        <div>
          <label className={label} htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            className={field}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label className={label} htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className={field}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            minLength={6}
            required
          />
          {mode === 'signup' && (
            <p className="mt-1 text-xs text-muted">At least 6 characters.</p>
          )}
        </div>

        {error && (
          <p className="rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="btn btn-primary w-full justify-center" disabled={busy}>
          {busy ? (
            'Working…'
          ) : (
            <>
              <span>{mode === 'signup' ? 'Create account' : 'Sign in'}</span>
              <ArrowRightIcon />
            </>
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        {mode === 'signup' ? (
          <>
            Already have an account?{' '}
            <Link className="font-medium text-green underline underline-offset-2" href={`/login?next=${encodeURIComponent(destination)}`}>
              Sign in
            </Link>
          </>
        ) : (
          <>
            New here?{' '}
            <Link className="font-medium text-green underline underline-offset-2" href={`/signup?next=${encodeURIComponent(destination)}`}>
              Create an account
            </Link>
          </>
        )}
      </p>
    </div>
  )
}

"use client"

import { useState } from 'react'

type FormState = {
  fullName: string
  email: string
  organisation: string
  country: string
  causeTitle: string
  causeSummary: string
  targetAmountUsd: string
  websiteOrSocial: string
  payoutNotes: string
  consent: boolean
  company: string
}

const initial: FormState = {
  fullName: '',
  email: '',
  organisation: '',
  country: '',
  causeTitle: '',
  causeSummary: '',
  targetAmountUsd: '',
  websiteOrSocial: '',
  payoutNotes: '',
  consent: false,
  company: '',
}

export function ApplyForm() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle')
  const [message, setMessage] = useState('')

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => {
      if (!e[key]) return e
      const next = { ...e }
      delete next[key]
      return next
    })
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setMessage('')
    setErrors({})
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string> }
      if (!res.ok) {
        setStatus('error')
        setErrors(data.errors ?? {})
        setMessage(data.error ?? 'Something went wrong. Please try again.')
        return
      }
      setStatus('sent')
      setForm(initial)
    } catch {
      setStatus('error')
      setMessage('Network error. Please check your connection and try again.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="card p-6">
        <p className="eyebrow">Application received</p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Thank you — we’ll review this personally.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          A real person reviews every application. If it looks like a fit, we’ll email you for the next step
          (documents and a short call). We don’t publish anything without verification.
        </p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setStatus('idle')}>
          Send another application
        </button>
      </div>
    )
  }

  const field = 'mt-1 w-full rounded-xl border border-rule bg-paper px-3.5 py-3 text-sm text-ink outline-none transition focus:border-green/40 focus:ring-2 focus:ring-green/10'
  const label = 'text-sm font-medium text-ink'
  const hint = 'mt-1 text-xs leading-relaxed text-muted'

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-7" noValidate>
      <p className="eyebrow">Application</p>
      <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Apply to start a fundraiser</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Takes a few minutes. We review applications manually and only publish verified causes.
      </p>

      <div className="mt-6 grid gap-4">
        <div className="hidden" aria-hidden="true">
          <label>Company <input tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => set('company', e.target.value)} /></label>
        </div>

        <div>
          <label className={label} htmlFor="fullName">Full name *</label>
          <input id="fullName" className={field} value={form.fullName} onChange={(e) => set('fullName', e.target.value)} autoComplete="name" required />
          {errors.fullName && <p className="mt-1 text-xs text-danger">{errors.fullName}</p>}
        </div>

        <div>
          <label className={label} htmlFor="email">Email address *</label>
          <input id="email" type="email" className={field} value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" required />
          <p className={hint}>We’ll use this to follow up. No spam.</p>
          {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="organisation">Organisation (optional)</label>
            <input id="organisation" className={field} value={form.organisation} onChange={(e) => set('organisation', e.target.value)} autoComplete="organization" />
          </div>
          <div>
            <label className={label} htmlFor="country">Country *</label>
            <input id="country" className={field} value={form.country} onChange={(e) => set('country', e.target.value)} autoComplete="country-name" required />
            {errors.country && <p className="mt-1 text-xs text-danger">{errors.country}</p>}
          </div>
        </div>

        <div>
          <label className={label} htmlFor="causeTitle">Cause title *</label>
          <input id="causeTitle" className={field} value={form.causeTitle} onChange={(e) => set('causeTitle', e.target.value)} placeholder="e.g. Clean water for ..." required />
          {errors.causeTitle && <p className="mt-1 text-xs text-danger">{errors.causeTitle}</p>}
        </div>

        <div>
          <label className={label} htmlFor="causeSummary">What is the money for? *</label>
          <textarea id="causeSummary" className={field + ' min-h-32 resize-y'} value={form.causeSummary} onChange={(e) => set('causeSummary', e.target.value)} placeholder="Who it helps, what the funds will buy, and how you’ll report back." required />
          {errors.causeSummary && <p className="mt-1 text-xs text-danger">{errors.causeSummary}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="targetAmountUsd">Target amount (USD, optional)</label>
            <input id="targetAmountUsd" inputMode="numeric" className={field} value={form.targetAmountUsd} onChange={(e) => set('targetAmountUsd', e.target.value.replace(/[^0-9]/g, ''))} placeholder="5000" />
            {errors.targetAmountUsd && <p className="mt-1 text-xs text-danger">{errors.targetAmountUsd}</p>}
          </div>
          <div>
            <label className={label} htmlFor="websiteOrSocial">Website or social link (optional)</label>
            <input id="websiteOrSocial" className={field} value={form.websiteOrSocial} onChange={(e) => set('websiteOrSocial', e.target.value)} placeholder="https://..." />
          </div>
        </div>

        <div>
          <label className={label} htmlFor="payoutNotes">Anything we should know about verification/payout? (optional)</label>
          <textarea id="payoutNotes" className={field + ' min-h-20 resize-y'} value={form.payoutNotes} onChange={(e) => set('payoutNotes', e.target.value)} placeholder="Who is accountable, documents you have, where the cause operates." />
        </div>

        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-rule text-green focus:ring-green/20" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} />
          <span>I confirm this information is accurate and I understand GivePeopleHope only publishes verified causes. *</span>
        </label>
        {errors.consent && <p className="-mt-2 text-xs text-danger">{errors.consent}</p>}

        {status === 'error' && message && (
          <div className="rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger">{message}</div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Submit application'}
          </button>
          <p className="text-xs text-muted">No payment. No commitment. Manual review.</p>
        </div>
      </div>
    </form>
  )
}

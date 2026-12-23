'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { StageCause } from './StageCause'
import { StageImages } from './StageImages'
import { StagePayout } from './StagePayout'
import { StageProof } from './StageProof'
import { StageReview } from './StageReview'
import { StageWho } from './StageWho'
import { initialDraft, stages, type ApplicationDraft, type Errors } from './types'
import { validateAll, validateStage } from './validation'

type Status = 'loading' | 'idle' | 'saving' | 'saved' | 'submitting' | 'submitted' | 'error'

export function ApplyForm() {
  const [draft, setDraft] = useState<ApplicationDraft>(initialDraft)
  const [stage, setStage] = useState(0)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('loading')
  const [message, setMessage] = useState('')
  const [restored, setRestored] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/applications')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!active) return
        if (data?.draft) {
          setDraft({ ...initialDraft, ...data.draft })
          setRestored(true)
        }
        setStatus('idle')
      })
      .catch(() => {
        if (!active) return
        setStatus('idle')
        setMessage('Could not load a saved draft. You can still continue.')
      })
    return () => {
      active = false
    }
  }, [])

  function set<K extends keyof ApplicationDraft>(key: K, value: ApplicationDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function goTo(index: number) {
    setStage(index)
    setErrors({})
    setMessage('')
  }

  async function save(mode: 'draft' | 'submit') {
    setStatus(mode === 'draft' ? 'saving' : 'submitting')
    setMessage('')
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...draft, mode }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        const msg = data.error || 'Could not save. Please try again.'
        setStatus('error')
        setMessage(msg)
        if (data.errors) setErrors(data.errors)
        if (typeof data.stage === 'number') setStage(data.stage)
        toast.error(msg)
        return
      }
      if (mode === 'submit') {
        setStatus('submitted')
        toast.success('Application sent for review.')
      } else {
        setStatus('saved')
        const msg = 'Draft saved. You can leave and come back to it.'
        setMessage(msg)
        toast.success('Draft saved')
      }
    } catch {
      const msg = 'Network error. Please try again.'
      setStatus('error')
      setMessage(msg)
      toast.error(msg)
    }
  }

  function continueToNext() {
    const found = validateStage(draft, stage)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      setMessage('Please fix the highlighted fields before continuing.')
      return
    }
    goTo(Math.min(stage + 1, stages.length - 1))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (stage < stages.length - 1) {
      continueToNext()
      return
    }
    const found = validateAll(draft)
    if (found) {
      setStage(found.stage)
      setErrors(found.errors)
      setMessage('Please check the highlighted stage before submitting.')
      return
    }
    setErrors({})
    void save('submit')
  }

  if (status === 'loading') {
    return (
      <div className="card p-6" aria-live="polite">
        <p className="text-sm text-muted">Loading your application…</p>
      </div>
    )
  }

  if (status === 'submitted') {
    return (
      <div className="card p-8">
        <p className="eyebrow">Application received</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink">Thank you.</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Your application is now in the review queue. Nothing is published yet and no
          donations can be made. We will contact you if we need documents or more detail.
        </p>
        <Link href="/account" className="btn btn-primary mt-6">
          Track your application
        </Link>
      </div>
    )
  }

  const busy = status === 'saving' || status === 'submitting'

  return (
    <form onSubmit={onSubmit} className="card p-5 sm:p-8" noValidate>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow">Application - step {stage + 1} of {stages.length}</p>
        <p className="text-xs text-muted">Saved privately. Nothing is public until approved.</p>
      </div>

      {/* Mobile: compact progress (6 pills overflow small screens). */}
      <div className="mt-4 sm:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-semibold text-ink">
            {stages[stage]}
          </p>
          <p className="text-xs text-muted">{Math.round(((stage + 1) / stages.length) * 100)}%</p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand" aria-hidden="true">
          <div
            className="h-full rounded-full bg-green transition-[width] duration-200"
            style={{ width: `${((stage + 1) / stages.length) * 100}%` }}
          />
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {stages.map((label, index) => (
            <span
              key={label}
              className={`h-1.5 flex-1 rounded-full ${index <= stage ? 'bg-green' : 'bg-rule'}`}
            />
          ))}
        </div>
      </div>

      {/* Desktop: labelled step pills. */}
      <ol aria-label="Application steps" className="mt-4 hidden gap-2 overflow-x-auto pb-2 sm:flex">
        {stages.map((label, index) => (
          <li key={label} className="shrink-0">
            <button
              type="button"
              onClick={() => goTo(index)}
              aria-current={index === stage ? 'step' : undefined}
              className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                index === stage
                  ? 'border-green bg-green text-white'
                  : 'border-rule bg-paper text-muted hover:text-green'
              }`}
            >
              <span aria-hidden="true">{index + 1}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>

      {restored ? (
        <p className="mt-4 rounded-xl bg-green-soft/50 px-4 py-3 text-xs text-green-deep">
          We restored your saved draft.
        </p>
      ) : null}

      <div className="mt-8">
        {stage === 0 ? <StageWho draft={draft} set={set} errors={errors} /> : null}
        {stage === 1 ? <StageCause draft={draft} set={set} errors={errors} /> : null}
        {stage === 2 ? <StageProof draft={draft} set={set} errors={errors} /> : null}
        {stage === 3 ? <StageImages draft={draft} set={set} errors={errors} /> : null}
        {stage === 4 ? <StagePayout draft={draft} set={set} errors={errors} /> : null}
        {stage === 5 ? (
          <StageReview draft={draft} set={set} errors={errors} onEdit={goTo} />
        ) : null}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="apply-website">Website (leave blank)</label>
        <input
          id="apply-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={draft.website}
          onChange={(event) => set('website', event.target.value)}
        />
      </div>

      {message ? (
        <p className="mt-6 text-sm text-muted" aria-live="polite">{message}</p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
        {stage > 0 ? (
          <button
            type="button"
            onClick={() => goTo(stage - 1)}
            disabled={busy}
            className="btn btn-ghost px-4 py-2.5 text-sm"
          >
            Back
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => void save('draft')}
          disabled={busy}
          className="btn btn-ghost px-4 py-2.5 text-sm"
        >
          {status === 'saving' ? 'Saving…' : 'Save draft'}
        </button>
        <button type="submit" disabled={busy} className="btn btn-primary px-5 py-2.5 text-sm">
          {status === 'submitting'
            ? 'Sending…'
            : stage === stages.length - 1
              ? 'Submit for review'
              : 'Continue'}
        </button>
      </div>
    </form>
  )
}

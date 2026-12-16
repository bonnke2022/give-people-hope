'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export type ApplicationStatus = 'new' | 'reviewing' | 'approved' | 'declined'

const statuses: ApplicationStatus[] = ['new', 'reviewing', 'approved', 'declined']

type Props = {
  id: string
  status: ApplicationStatus
}

/** Small leaf control for the admin queue. Session + admin allowlist required. */
export function ApplicationStatusControl({ id, status }: Props) {
  const router = useRouter()
  const [value, setValue] = useState<ApplicationStatus>(status)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: value }),
      })
      if (!res.ok) {
        setMessage('Could not save.')
        return
      }
      setMessage('Saved.')
      router.refresh()
    } catch {
      setMessage('Network error.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-rule pt-4">
      <label className="text-xs font-medium text-muted" htmlFor={`status-${id}`}>
        Status
      </label>
      <select
        id={`status-${id}`}
        className="rounded-xl border border-rule bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-green/40 focus:ring-2 focus:ring-green/10"
        value={value}
        onChange={(e) => setValue(e.target.value as ApplicationStatus)}
        disabled={saving}
      >
        {statuses.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="btn btn-ghost px-4 py-2 text-sm"
        onClick={save}
        disabled={saving || value === status}
      >
        {saving ? 'Saving…' : 'Update'}
      </button>
      {message && <span className="text-xs text-muted" aria-live="polite">{message}</span>}
    </div>
  )
}

'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'
import {
  applicationStatuses,
  statusLabels,
  type ApplicationStatus,
} from '@/lib/applications/status'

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
        const msg = 'Could not save status.'
        setMessage(msg)
        toast.error(msg)
        return
      }
      const label = statusLabels[value]
      setMessage('Saved.')
      toast.success(`Status updated to "${label}".`)
      router.refresh()
    } catch {
      const msg = 'Network error.'
      setMessage(msg)
      toast.error(msg)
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
        {applicationStatuses.map((item) => (
          <option key={item} value={item}>
            {statusLabels[item]}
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

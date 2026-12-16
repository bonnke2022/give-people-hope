'use client'

import { useEffect, useState } from 'react'

export function ShareRow({ title }: { title: string }) {
  const [url, setUrl] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setUrl(window.location.href)
  }, [])

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost px-4 py-2 text-sm"
      >
        Share on WhatsApp
      </a>
      <button
        type="button"
        onClick={copy}
        className="btn btn-ghost px-4 py-2 text-sm"
        aria-live="polite"
      >
        {copied ? 'Link copied' : 'Copy link'}
      </button>
    </div>
  )
}

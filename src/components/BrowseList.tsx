'use client'

import { useState } from 'react'
import { CampaignCard } from './CampaignCard'
import { campaigns, categories, type CampaignCategory } from '@/lib/campaigns'

type Filter = 'All' | CampaignCategory

export function BrowseList() {
  const [filter, setFilter] = useState<Filter>('All')
  const visible =
    filter === 'All'
      ? campaigns
      : campaigns.filter((campaign) => campaign.category === filter)

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter causes by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="chip"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'cause' : 'causes'}
        {filter !== 'All' ? ` in ${filter}` : ''}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((campaign) => (
          <CampaignCard key={campaign.slug} campaign={campaign} />
        ))}
      </div>

      {visible.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-rule p-8 text-center">
          <p className="text-sm text-muted">
            Nothing here yet. Try another category.
          </p>
        </div>
      )}
    </div>
  )
}

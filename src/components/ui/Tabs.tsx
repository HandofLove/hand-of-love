'use client'

import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tab = { id: string; label: string; content: ReactNode }

export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id)

  return (
    <div>
      <div role="tablist" className="mb-8 flex gap-2 border-b border-ink/15">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            id={`tab-${id}`}
            aria-selected={active === id}
            aria-controls={`panel-${id}`}
            onClick={() => setActive(id)}
            className={cn(
              '-mb-px border-b-2 px-4 py-3 font-medium transition-colors',
              active === id ? 'border-brand text-brand' : 'border-transparent text-ink/60 hover:text-ink',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }) => (
        <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={active !== id}>
          {content}
        </div>
      ))}
    </div>
  )
}

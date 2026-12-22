'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { cn } from '@/lib/cn'
import type { Initiative } from '@/lib/initiatives'

export function InitiativeIndex({ items }: { items: Initiative[] }) {
  const [active, setActive] = useState(0)

  return (
    <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {items.map(({ slug, year, title, area, summary, image }, n) => (
          <li key={slug}>
            <Link
              href={`/initiatives/${slug}`}
              onMouseEnter={() => setActive(n)}
              onFocus={() => setActive(n)}
              className="group block py-8"
            >
              <Photo src={image} alt="" className="mb-5 aspect-[16/9] lg:hidden" />
              <span className="text-sm text-brand">{year} · {area}</span>
              <span className={cn('mt-1 block font-display text-4xl transition-colors', n === active ? 'text-brand' : 'text-ink')}>
                {title}
              </span>
              <span className="mt-2 block max-w-md text-ink/70">{summary}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden lg:block">
        <div className="sticky top-28 h-[60svh]">
          {items.map(({ slug, image }, n) => (
            <Photo
              key={slug}
              src={image}
              alt=""
              sizes="40vw"
              className={cn('absolute inset-0 transition-opacity duration-500', n === active ? 'opacity-100' : 'opacity-0')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

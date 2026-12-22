import type { Initiative } from '@/lib/initiatives'

export function Facts({ facts }: { facts: Initiative['facts'] }) {
  return (
    <dl className="divide-y divide-ink/15 border-y border-ink/15 text-sm">
      {facts.map(({ label, value }) => (
        <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
          <dt className="text-ink/55">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

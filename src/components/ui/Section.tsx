import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const tones = { white: 'bg-white', mist: 'bg-mist', brand: 'bg-brand text-white', ink: 'bg-ink text-white' }

type Props = { tone?: keyof typeof tones; className?: string; children: ReactNode }

export function Section({ tone = 'white', className, children }: Props) {
  return (
    <section className={cn('py-20 md:py-28', tones[tone], className)}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  )
}

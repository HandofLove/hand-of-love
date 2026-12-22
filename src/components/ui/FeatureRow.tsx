import type { ReactNode } from 'react'
import { Photo } from '@/components/ui/Photo'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/cn'

type Props = { title: string; image: string; flip?: boolean; tone?: 'white' | 'mist'; children: ReactNode }

export function FeatureRow({ title, image, flip, tone, children }: Props) {
  return (
    <Section tone={tone}>
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Photo src={image} alt="" reveal parallax className={cn('aspect-[4/5]', flip && 'md:order-2')} />
        <div className="max-w-md space-y-5 leading-relaxed text-ink/80">
          <h2 className="font-display text-h2 text-ink">{title}</h2>
          {children}
        </div>
      </div>
    </Section>
  )
}

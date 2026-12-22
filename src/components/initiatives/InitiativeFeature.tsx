import Link from 'next/link'
import { Facts } from '@/components/initiatives/Facts'
import { Photo } from '@/components/ui/Photo'
import { RichText } from '@/components/ui/RichText'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/cn'
import type { Initiative } from '@/lib/initiatives'

type Props = { initiative: Initiative; flip?: boolean; tone?: 'white' | 'mist' }

export function InitiativeFeature({ initiative: { slug, year, title, image, body, facts }, flip, tone }: Props) {
  return (
    <Section tone={tone}>
      <div className="grid items-start gap-12 md:grid-cols-2 md:gap-20">
        <Photo src={image} alt="" reveal parallax className={cn('aspect-[4/5]', flip && 'md:order-2')} />
        <div className="max-w-md space-y-5 leading-relaxed text-ink/80 md:pt-6">
          <p className="font-display text-5xl italic text-brand">{year}</p>
          <h2 className="font-display text-h2 text-ink">{title}</h2>
          <RichText doc={body} />
          <Facts facts={facts} />
          <Link href={`/initiatives/${slug}`} className="inline-block text-ink underline underline-offset-4 hover:text-brand">
            Read the full story
          </Link>
        </div>
      </div>
    </Section>
  )
}

import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { InitiativeFeature } from '@/components/initiatives/InitiativeFeature'
import { LinkButton } from '@/components/ui/Button'
import { CallToAction } from '@/components/ui/CallToAction'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { getInitiatives } from '@/lib/initiatives'

export const metadata: Metadata = { title: 'Initiatives' }


export default async function Initiatives() {
  const c = await getContent('initiatives')
  const initiatives = await getInitiatives()

  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <Section className="pb-4 md:pb-8">
        <p className="max-w-3xl font-display text-h2">
          {c.lead}
        </p>
      </Section>
      {initiatives.map((initiative, n) => (
        <InitiativeFeature key={initiative.slug} initiative={initiative} flip={n % 2 === 1} tone={n % 2 ? 'mist' : 'white'} />
      ))}
      <Section tone="ink">
        <h2 className="mb-10 font-display text-h2">{c.areasHeading}</h2>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {c.areas.map(({ name, note }) => (
            <li key={name} className="flex flex-wrap items-baseline justify-between gap-2 py-6">
              <span className="font-display text-3xl md:text-4xl">{name}</span>
              <span className="text-sky">{note}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="grid gap-10 md:grid-cols-2 md:gap-20">
          <h2 className="font-display text-h2">{c.partnersHeading}</h2>
          <div className="max-w-md space-y-5 text-ink/80">
            <p>
              {c.partnersText}
            </p>
            <LinkButton href="/get-involved">Partner with us</LinkButton>
          </div>
        </div>
      </Section>
      <CallToAction page="initiatives" />
    </>
  )
}

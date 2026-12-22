import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { DonateButton } from '@/components/ui/DonateButton'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'

export const metadata: Metadata = { title: 'Ways to give' }


export default async function Give() {
  const c = await getContent('give')
  const s = await getContent('contact')
  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <Section>
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          <div className="max-w-md space-y-5 text-ink/80">
            <h2 className="font-display text-h2 text-ink">{c.onlineHeading}</h2>
            <p>{c.onlineText}</p>
            <DonateButton size="md" className="mt-2" />
          </div>
          <div className="max-w-md space-y-5 text-ink/80">
            <h2 className="font-display text-h2 text-ink">{c.packHeading}</h2>
            <ul className="divide-y divide-ink/15 border-y border-ink/15 font-display text-3xl text-ink">
              {c.pack.map((item) => (
                <li key={item} className="py-4">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <div className="max-w-xl space-y-4 text-ink/80">
          <h2 className="font-display text-h2 text-ink">{c.otherHeading}</h2>
          <p>
            {c.otherText}{' '}
            <a href={`mailto:${s.email}`} className="text-brand underline underline-offset-4">{s.email}</a> and we will send the details.
          </p>
        </div>
      </Section>
    </>
  )
}

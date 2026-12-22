import { getContent } from '@/lib/content'
import { LinkButton } from '@/components/ui/Button'
import { DonateButton } from '@/components/ui/DonateButton'
import { Section } from '@/components/ui/Section'

export async function CallToAction({ page }: { page: 'about' | 'initiatives' }) {
  const c = await getContent(page)
  return (
    <Section tone="ink" className="py-16 md:py-20">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-lg font-display text-h2">{c.ctaHeading}</h2>
        <div className="flex flex-wrap gap-3">
          <DonateButton tone="light" />
          <LinkButton href="/get-involved" tone="outline">Volunteer or partner</LinkButton>
        </div>
      </div>
    </Section>
  )
}

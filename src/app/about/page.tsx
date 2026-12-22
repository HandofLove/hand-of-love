import { Paragraphs } from '@/components/ui/Paragraphs'
import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { CallToAction } from '@/components/ui/CallToAction'
import { FeatureRow } from '@/components/ui/FeatureRow'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'

export const metadata: Metadata = { title: 'About' }

export default async function About() {
  const c = await getContent('about')
  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <FeatureRow title={c.whyTitle} image={c.whyImage}>
        <Paragraphs text={c.whyText} />
      </FeatureRow>
      <Section tone="ink">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-hero">
            100x, not <span className="strike">100%</span>
          </h2>
          <p className="mt-6 text-lg/relaxed text-white/75">
            {c.mottoText}
          </p>
        </div>
      </Section>
      <FeatureRow title={c.foundationTitle} image={c.foundationImage} flip tone="mist">
        <Paragraphs text={c.foundationText} />
      </FeatureRow>
      <CallToAction page="about" />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Facts } from '@/components/initiatives/Facts'
import { DonateButton } from '@/components/ui/DonateButton'
import { RichText } from '@/components/ui/RichText'
import { CallToAction } from '@/components/ui/CallToAction'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { getInitiative, getInitiatives } from '@/lib/initiatives'

export async function generateStaticParams() {
  const slugs = (await getInitiatives()).map(({ slug }) => ({ slug }))
  return slugs.length ? slugs : [{ slug: 'none' }] // the build needs at least one
}

export async function generateMetadata({ params }: PageProps<'/initiatives/[slug]'>): Promise<Metadata> {
  const initiative = await getInitiative((await params).slug)
  return { title: initiative?.title, description: initiative?.summary }
}

export default async function InitiativePage({ params }: PageProps<'/initiatives/[slug]'>) {
  const initiative = await getInitiative((await params).slug)
  if (!initiative) notFound()

  return (
    <>
      <PageHeader title={initiative.title} image={initiative.image}>
        {initiative.year} · {initiative.area}
      </PageHeader>
      <Section>
        <div className="max-w-2xl space-y-6 text-lg/relaxed text-ink/80">
          <RichText doc={initiative.body} className="[&>p:first-child]:font-display [&>p:first-child]:text-3xl/tight [&>p:first-child]:text-ink" />
          <Facts facts={initiative.facts} />
          <div className="flex flex-wrap items-center gap-6 pt-4">
            <DonateButton />
            <Link href="/initiatives" className="underline underline-offset-4 hover:text-brand">
              All initiatives
            </Link>
          </div>
        </div>
      </Section>
      <CallToAction page="initiatives" />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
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
  const more = (await getInitiatives()).filter((i) => i.slug !== initiative.slug).slice(0, 3)

  return (
    <>
      <PageHeader title={initiative.title} image={initiative.image}>
        {initiative.year} · {initiative.area}
      </PageHeader>
      <Section>
        {initiative.facts.length > 0 && (
          <dl className="mb-14 flex flex-wrap gap-4">
            {initiative.facts.map((f) => (
              <div key={f.label} className="min-w-40 flex-1 rounded-2xl bg-mist p-6">
                <dd className="font-display text-3xl text-brand">{f.value}</dd>
                <dt className="mt-1 text-sm text-ink/70">{f.label}</dt>
              </div>
            ))}
          </dl>
        )}
        <div className="grid items-start gap-12 md:grid-cols-[1.6fr_1fr]">
          <RichText doc={initiative.body} className="text-lg/relaxed text-ink/80" />
          <aside className="space-y-6 rounded-2xl bg-ink p-8 text-white md:sticky md:top-32">
            <p className="font-display text-2xl">{initiative.summary}</p>
            <div className="flex flex-wrap items-center gap-4">
              <DonateButton />
              <Link href="/get-involved" className="underline underline-offset-4">Volunteer with us</Link>
            </div>
          </aside>
        </div>
        {!!initiative.photos?.length && (
          <div className="mt-16 columns-2 gap-4 md:columns-3">
            {initiative.photos.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={`${initiative.title} photo`} loading="lazy" className="mb-4 w-full rounded-2xl" />
            ))}
          </div>
        )}
        {more.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-6 font-display text-h2">More initiatives</h2>
            <div className="grid gap-5 sm:grid-cols-3">
              {more.map((i) => (
                <Link key={i.slug} href={`/initiatives/${i.slug}`} className="group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                  <p className="mt-3 font-display text-2xl group-hover:text-brand">{i.title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Section>
      <CallToAction page="initiatives" />
    </>
  )
}

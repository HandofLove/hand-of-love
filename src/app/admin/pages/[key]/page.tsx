import { notFound } from 'next/navigation'
import { ContentForm } from '@/components/admin/ContentForm'
import { arrange, defaults, merge, saved, type PageKey } from '@/lib/content'
import { LinkButton } from '@/components/ui/Button'
import { requireAdmin } from '@/lib/supabase/server'

const titles: Record<PageKey, [string, string]> = {
  home: ['Home', '/'],
  about: ['About', '/about'],
  initiatives: ['Initiatives', '/initiatives'],
  gallery: ['Gallery', '/gallery'],
  involved: ['Get involved', '/get-involved'],
  give: ['Ways to give', '/give'],
  volunteer: ['Volunteer questions', '/get-involved'],
  partner: ['Partner questions', '/get-involved'],
  contact: ['Contact', '/contact'],
  nav: ['Navigation bar', '/'],
  footer: ['Footer', '/'],
}

export default async function EditPage({ params }: PageProps<'/admin/pages/[key]'>) {
  const { key } = await params
  if (!Object.hasOwn(defaults, key)) notFound()
  const db = await requireAdmin()
  const { data } = await db.from('pages').select('key, data').in('key', saved(key))
  const [title, live] = titles[key as PageKey]

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-h2">{title}</h1>
          <p className="text-sm text-ink/60">Change anything below, then press Save.</p>
        </div>
        <LinkButton href={live} target="_blank" tone="quiet" size="sm">View on website ↗</LinkButton>
      </div>
      <ContentForm key={key} page={key} initial={arrange(defaults[key as PageKey], merge(key, data ?? []))} />
    </>
  )
}

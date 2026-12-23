import { LinkSpinner, SubmitButton } from '@/components/ui/Pending'
import { FileText, Images, Pencil, PencilLine } from 'lucide-react'
import Link from 'next/link'
import { deleteInitiative, importStarter } from '@/app/admin/actions'
import { DeleteButton } from '@/components/admin/DeleteButton'
import { iconButton } from '@/components/admin/icons'
import { buttonClass, LinkButton } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { requireAdmin } from '@/lib/supabase/server'

const card = 'rounded-2xl bg-white shadow-sm ring-1 ring-ink/10'

export default async function Admin() {
  const db = await requireAdmin()
  const [{ data }, { count }] = await Promise.all([
    db.from('initiatives').select('id, title, year, area, cover_image, published').order('created_at'),
    db.from('gallery_images').select('id', { count: 'exact', head: true }),
  ])
  const rows = data ?? []
  const published = rows.filter((r) => r.published).length
  const stats = [
    { label: 'Published', value: published, Icon: FileText },
    { label: 'Drafts', value: rows.length - published, Icon: PencilLine },
    { label: 'Photos', value: count ?? 0, Icon: Images },
  ]

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-h2">Initiatives</h1>
        <LinkButton href="/admin/initiatives/new" size="sm">+ New initiative <LinkSpinner /></LinkButton>
      </div>
      <dl className="mb-8 grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={cn(card, 'p-5')}>
            <dt className="flex items-center justify-between text-ink/60">{s.label}<s.Icon className="size-4" /></dt>
            <dd className="mt-2 font-display text-2xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      <section className={cn(card, 'overflow-x-auto')}>
        <h2 className="border-b border-ink/10 px-5 py-4 font-medium">Initiatives</h2>
        <table className="w-full text-left text-sm">
          <thead className="text-ink/55">
            <tr>
              {['Title', 'Year', 'Area', 'Status', ''].map((h, n) => (
                <th key={n} className="px-5 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10 border-t border-ink/10">
            {rows.map((i) => (
              <tr key={i.id} className="hover:bg-mist/50">
                <td className="px-5 py-3">
                  <span className="flex items-center gap-3 font-medium">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {i.cover_image && <img src={i.cover_image} alt="" className="size-10 rounded-lg object-cover" />}
                    {i.title}
                  </span>
                </td>
                <td className="px-5 py-3">{i.year}</td>
                <td className="px-5 py-3">{i.area}</td>
                <td className="px-5 py-3">
                  <span className={cn('rounded-full px-3 py-1 text-xs font-medium', i.published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800')}>
                    {i.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <span className="flex justify-end gap-2">
                    <Link href={`/admin/initiatives/${i.id}`} title={`Edit ${i.title}`} aria-label={`Edit ${i.title}`} className={cn(iconButton, 'text-brand hover:bg-mist')}>
                      <LinkSpinner><Pencil className="size-4" /></LinkSpinner>
                    </Link>
                    <DeleteButton name={i.title} action={deleteInitiative.bind(null, i.id)} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <form action={importStarter} className="p-10 text-center">
            <p className="mb-4">No initiatives yet.</p>
            <SubmitButton busy="Importing…" className={buttonClass({ tone: 'quiet' })}>Import the current site content</SubmitButton>
          </form>
        )}
      </section>
    </>
  )
}

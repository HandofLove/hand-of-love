import { LinkSpinner } from '@/components/ui/Pending'
import Link from 'next/link'
import { deletePhoto } from '@/app/admin/actions'
import { DeleteButton } from '@/components/admin/DeleteButton'
import { PhotoForm } from '@/components/admin/PhotoForm'
import { requireAdmin } from '@/lib/supabase/server'

const size = 20

export default async function AdminGallery({ searchParams }: PageProps<'/admin/gallery'>) {
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1)
  const db = await requireAdmin()
  const { data, count } = await db
    .from('gallery_images')
    .select('*', { count: 'exact' })
    .order('sort_order', { ascending: false })
    .range((page - 1) * size, page * size - 1)
  const last = Math.max(1, Math.ceil((count ?? 0) / size))

  return (
    <>
      <h1 className="mb-6 font-display text-h2">Photos</h1>
      <details className="mb-6">
        <summary className="mb-4 cursor-pointer font-medium text-brand">+ Upload photos</summary>
        <PhotoForm />
      </details>
      <section className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-ink/10">
        <table className="w-full text-left text-sm">
          <thead className="text-ink/55">
            <tr>
              {['Photo', 'Caption', 'Year', ''].map((h, n) => (
                <th key={n} className="px-5 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10 border-t border-ink/10">
            {data?.map((p) => (
              <tr key={p.id} className="hover:bg-mist/50">
                <td className="px-5 py-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.url} alt="" loading="lazy" className="size-12 rounded-lg object-cover" />
                </td>
                <td className="px-5 py-2">{p.caption}</td>
                <td className="px-5 py-2">{p.year}</td>
                <td className="px-5 py-2 text-right">
                  <DeleteButton name={p.caption || 'this photo'} action={deletePhoto.bind(null, p.id, p.url)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between border-t border-ink/10 px-5 py-3 text-sm">
          <span>{count ?? 0} {count === 1 ? 'photo' : 'photos'} · page {page} of {last}</span>
          <span className="flex gap-4 text-brand">
            {page > 1 && <Link href={`/admin/gallery?page=${page - 1}`}>Previous <LinkSpinner /></Link>}
            {page < last && <Link href={`/admin/gallery?page=${page + 1}`}>Next <LinkSpinner /></Link>}
          </span>
        </div>
      </section>
    </>
  )
}

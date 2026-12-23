import { LinkSpinner } from '@/components/ui/Pending'
import { Eye, X } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { deleteResponse } from '@/app/admin/actions'
import { ContentForm } from '@/components/admin/ContentForm'
import { DeleteButton } from '@/components/admin/DeleteButton'
import { iconButton } from '@/components/admin/icons'
import { arrange, defaults, merge } from '@/lib/content'
import { cn } from '@/lib/cn'
import { requireAdmin } from '@/lib/supabase/server'

const size = 20

export default async function Forms({ searchParams }: PageProps<'/admin/forms'>) {
  const query = await searchParams
  const form = query.form === 'partner' ? 'partner' : 'volunteer'
  const view = query.view === 'responses' ? 'responses' : 'questions'
  const page = Math.max(1, Math.floor(Number(query.page)) || 1)
  const db = await requireAdmin()

  const saved = view === 'questions' ? (await db.from('pages').select('key, data').eq('key', form)).data : null
  const { data: responses, count, error } = await db
    .from('form_responses')
    .select('*', { count: 'exact' })
    .eq('form', form)
    .order('created_at', { ascending: false })
    .range((page - 1) * size, page * size - 1)
  if (error && page > 1) redirect(`/admin/forms?form=${form}&view=responses`) // that page no longer exists
  const last = Math.max(1, Math.ceil((count ?? 0) / size))
  const pageLink = (n: number) => `/admin/forms?form=${form}&view=responses&page=${n}`

  const tab = (active: boolean) => cn('rounded-md px-3 py-1.5 font-medium', active ? 'bg-white text-ink shadow-sm' : 'text-ink/60 hover:text-ink')
  const group = 'flex gap-1 rounded-lg bg-ink/5 p-1'

  return (
    <>
      <h1 className="mb-4 font-display">Forms</h1>
      <div className="mb-6 flex flex-wrap justify-between gap-3">
        <nav aria-label="Form" className={group}>
          <Link href={`/admin/forms?form=volunteer&view=${view}`} className={tab(form === 'volunteer')}>Volunteer <LinkSpinner /></Link>
          <Link href={`/admin/forms?form=partner&view=${view}`} className={tab(form === 'partner')}>Partner with us <LinkSpinner /></Link>
        </nav>
        <nav aria-label="View" className={group}>
          <Link href={`/admin/forms?form=${form}&view=questions`} className={tab(view === 'questions')}>Questions <LinkSpinner /></Link>
          <Link href={`/admin/forms?form=${form}&view=responses`} className={tab(view === 'responses')}>Responses{count ? ` (${count})` : ''} <LinkSpinner /></Link>
        </nav>
      </div>

      {view === 'questions' ? (
        <ContentForm key={form} page={form} initial={arrange(defaults[form], merge(form, saved ?? []))} />
      ) : (
        <>
          {error && <p role="alert">Could not load responses: {error.message}</p>}
          {responses && !responses.length && <p className="text-ink/60">No responses yet.</p>}
          {!!responses?.length && (
            <section className="overflow-hidden rounded-xl border border-ink/10 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-ink/50">
                    <tr>
                      {['From', 'Message', 'Received', ''].map((h, n) => (
                        <th key={n} className="px-4 py-3 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10 border-t border-ink/10">
                    {responses.map((r) => {
                      const answers = r.answers as { question: string; answer: string }[]
                      const [name, contact, ...rest] = answers.map((a) => a.answer)
                      const date = new Date(r.created_at).toLocaleDateString('en-GB', { dateStyle: 'medium' })
                      return (
                        <tr key={r.id} className="hover:bg-mist/50">
                          <td className="px-4 py-2">
                            <p className="max-w-52 truncate font-medium">{name || '—'}</p>
                            <p className="max-w-52 truncate text-ink/50">{contact}</p>
                          </td>
                          <td className="px-4 py-2">
                            <p className="max-w-64 truncate text-ink/70">{rest.filter(Boolean).at(-1) ?? '—'}</p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-2 text-ink/60">{date}</td>
                          <td className="px-4 py-2">
                            <div className="flex justify-end gap-1">
                              <button popoverTarget={r.id} title="View response" aria-label={`View response from ${name}`} className={cn(iconButton, 'text-brand hover:bg-mist')}>
                                <Eye className="size-4" />
                              </button>
                              <DeleteButton name="this response" action={deleteResponse.bind(null, r.id)} />
                            </div>
                            <div id={r.id} popover="auto" className="m-auto max-h-[80vh] w-[min(92vw,32rem)] overflow-y-auto rounded-xl p-6 shadow-xl backdrop:bg-ink/50">
                              <div className="mb-4 flex items-center justify-between gap-4">
                                <h2 className="text-base font-semibold">{name || 'Response'} · {date}</h2>
                                <button popoverTarget={r.id} popoverTargetAction="hide" aria-label="Close" className={iconButton}><X className="size-4" /></button>
                              </div>
                              <dl className="space-y-3">
                                {answers.map((a, i) => (
                                  <div key={i}>
                                    <dt className="text-xs text-ink/50">{a.question}</dt>
                                    <dd className="whitespace-pre-wrap break-words">{a.answer || '—'}</dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-ink/10 px-4 py-3">
                <span className="text-ink/60">{count} {count === 1 ? 'response' : 'responses'} · page {page} of {last}</span>
                <span className="flex gap-4 font-medium text-brand">
                  {page > 1 && <Link href={pageLink(page - 1)}>Previous <LinkSpinner /></Link>}
                  {page < last && <Link href={pageLink(page + 1)}>Next <LinkSpinner /></Link>}
                </span>
              </div>
            </section>
          )}
        </>
      )}
    </>
  )
}

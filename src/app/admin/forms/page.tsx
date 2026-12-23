import Link from 'next/link'
import { deleteResponse } from '@/app/admin/actions'
import { ContentForm } from '@/components/admin/ContentForm'
import { DeleteButton } from '@/components/admin/DeleteButton'
import { arrange, defaults, merge } from '@/lib/content'
import { cn } from '@/lib/cn'
import { requireAdmin } from '@/lib/supabase/server'

export default async function Forms({ searchParams }: PageProps<'/admin/forms'>) {
  const query = await searchParams
  const form = query.form === 'partner' ? 'partner' : 'volunteer'
  const view = query.view === 'responses' ? 'responses' : 'questions'
  const db = await requireAdmin()

  const saved = view === 'questions' ? (await db.from('pages').select('key, data').eq('key', form)).data : null
  const { data: responses, count, error } = await db
    .from('form_responses')
    .select('*', { count: 'exact' })
    .eq('form', form)
    .order('created_at', { ascending: false })
    .limit(100)

  const tab = (active: boolean) => cn('rounded-md px-3 py-1.5 font-medium', active ? 'bg-white text-ink shadow-sm' : 'text-ink/60 hover:text-ink')
  const group = 'flex gap-1 rounded-lg bg-ink/5 p-1'

  return (
    <>
      <h1 className="mb-4 font-display">Forms</h1>
      <div className="mb-6 flex flex-wrap justify-between gap-3">
        <nav aria-label="Form" className={group}>
          <Link href={`/admin/forms?form=volunteer&view=${view}`} className={tab(form === 'volunteer')}>Volunteer</Link>
          <Link href={`/admin/forms?form=partner&view=${view}`} className={tab(form === 'partner')}>Partner with us</Link>
        </nav>
        <nav aria-label="View" className={group}>
          <Link href={`/admin/forms?form=${form}&view=questions`} className={tab(view === 'questions')}>Questions</Link>
          <Link href={`/admin/forms?form=${form}&view=responses`} className={tab(view === 'responses')}>Responses{count ? ` (${count})` : ''}</Link>
        </nav>
      </div>

      {view === 'questions' ? (
        <ContentForm key={form} page={form} initial={arrange(defaults[form], merge(form, saved ?? []))} />
      ) : (
        <>
          {error && <p role="alert">Could not load responses: {error.message}</p>}
          {responses && !responses.length && <p className="text-ink/60">No responses yet.</p>}
          <ul className="space-y-4">
            {responses?.map((r) => (
              <li key={r.id} className="rounded-xl border border-ink/10 bg-white p-5">
                <div className="mb-3 flex items-center justify-between text-ink/50">
                  {new Date(r.created_at).toLocaleDateString('en-GB', { dateStyle: 'medium' })}
                  <DeleteButton name="this response" action={deleteResponse.bind(null, r.id)} />
                </div>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {(r.answers as { question: string; answer: string }[]).map((a, i) => (
                    <div key={i}>
                      <dt className="text-xs text-ink/50">{a.question}</dt>
                      <dd className="whitespace-pre-wrap break-words">{a.answer || '—'}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

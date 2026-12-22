import Link from 'next/link'
import { deleteResponse } from '@/app/admin/actions'
import { DeleteButton } from '@/components/admin/DeleteButton'
import { requireAdmin } from '@/lib/supabase/server'

export default async function Responses({ searchParams }: PageProps<'/admin/responses'>) {
  const form = (await searchParams).form === 'partner' ? 'partner' : 'volunteer'
  const db = await requireAdmin()
  const { data, error } = await db.from('form_responses').select('*').eq('form', form).order('created_at', { ascending: false }).limit(100)

  return (
    <>
      <h1 className="mb-4 font-display">Responses</h1>
      <div className="mb-5 flex gap-2">
        {['volunteer', 'partner'].map((f) => (
          <Link key={f} href={`/admin/responses?form=${f}`} className={`rounded-md px-3 py-1.5 font-medium capitalize ${f === form ? 'bg-ink text-white' : 'bg-white ring-1 ring-ink/10'}`}>{f}</Link>
        ))}
      </div>
      {error && <p role="alert">Could not load responses: {error.message}</p>}
      {data && !data.length && <p className="text-ink/60">No responses yet.</p>}
      <ul className="space-y-4">
        {data?.map((r) => (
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
  )
}

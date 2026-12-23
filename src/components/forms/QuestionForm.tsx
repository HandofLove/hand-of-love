'use client'

import { Spinner } from '@/components/ui/Pending'
import { startTransition, useActionState, type FormEvent } from 'react'
import { sendResponse } from '@/app/get-involved/actions'

type Question = { question: string; type: string; options: string; required: string }
const input = 'mt-1 w-full rounded-lg border border-ink/20 bg-white px-4 py-3 focus-visible:border-brand'
const types: Record<string, string> = { Email: 'email', Phone: 'tel' }

export function QuestionForm({ form, questions, submit, thanks }: { form: 'volunteer' | 'partner'; questions: Question[]; submit: string; thanks: string }) {
  const [state, action, pending] = useActionState(sendResponse.bind(null, form), { sent: false, error: '' })
  if (state.sent) return <p role="status" className="rounded-2xl bg-mist p-6">{thanks}</p>

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    startTransition(() => action(data))
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-5">
      {questions.map((q, i) => {
        const props = { name: `q${i}`, required: q.required === 'Yes', className: input, maxLength: 3000 }
        return (
          <label key={i} className="block text-sm font-medium">
            {q.question}
            {q.type === 'Long answer' ? (
              <textarea rows={5} {...props} />
            ) : q.type === 'Multiple choice' ? (
              <select {...props}>
                <option value="">Choose one</option>
                {q.options.split(',').map((o) => <option key={o}>{o.trim()}</option>)}
              </select>
            ) : (
              <input type={types[q.type] ?? 'text'} {...props} />
            )}
          </label>
        )
      })}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state.error && <p role="alert" className="text-red-700">{state.error}</p>}
      <button disabled={pending} className="rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-ink">{pending ? <span className="inline-flex items-center gap-2"><Spinner />Sending…</span> : submit}</button>
    </form>
  )
}

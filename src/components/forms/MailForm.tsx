'use client'

import { useState, type FormEvent } from 'react'

type Field = { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'textarea'; required?: boolean }
type Props = { subject: string; fields: Field[]; submit: string; to: string }

const input = 'mt-1 w-full rounded-lg border border-ink/20 bg-white px-4 py-3 focus-visible:border-brand'

export function MailForm({ subject, fields, submit, to }: Props) {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = fields.map(({ name, label }) => `${label}: ${data.get(name)}`).join('\n')
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-5">
      {fields.map(({ name, label, type = 'text', required }) => (
        <label key={name} className="block text-sm font-medium">
          {label}
          {type === 'textarea' ? (
            <textarea name={name} required={required} rows={5} className={input} />
          ) : (
            <input name={name} type={type} required={required} className={input} />
          )}
        </label>
      ))}
      <button className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-ink">
        {submit}
      </button>
      {sent && (
        <p role="status" className="text-sm text-ink/70">
          Your email app should open with your message. If it does not, write to {to}.
        </p>
      )}
    </form>
  )
}

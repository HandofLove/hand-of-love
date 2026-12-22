'use client'

import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { buttonClass } from '@/components/ui/Button'
import { browserClient } from '@/lib/supabase/client'
import { Eye, EyeOff } from 'lucide-react'

const input = 'mt-1 w-full rounded-lg border border-ink/20 bg-white px-4 py-2.5 focus-visible:border-brand'

export default function Login() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [show, setShow] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const form = new FormData(e.currentTarget)
    const db = browserClient()
    const { data, error } = await db.auth.signInWithPassword({
      email: String(form.get('email')),
      password: String(form.get('password')),
    })
    if (error) {
      setError(error.message)
      setBusy(false)
      return
    }
    const { data: profile } = await db.from('profiles').select('role').eq('id', data.user.id).single()
    if (profile?.role === 'admin') return window.location.assign('/admin')
    await db.auth.signOut()
    setError('This account does not have admin access.')
    setBusy(false)
  }

  return (
    <div className="flex min-h-[calc(100svh-3rem)] flex-col items-center justify-center gap-4">
      <Image src="/logo-sky.png" alt="Hand of Love" width={200} height={105} className="h-16 w-auto" />
      <div className="w-full max-w-sm rounded-2xl bg-mist p-6 shadow-xl shadow-ink/10">
        <h1 className="text-center font-display text-3xl">Welcome back</h1>
        <form onSubmit={submit} className="mt-5 space-y-3">
          <label className="block text-sm font-medium">
            Email
            <input name="email" type="email" autoComplete="email" required className={input} />
          </label>
         
<label className="block text-sm font-medium">
  Password
  <div className="relative mt-1">
    <input
      name="password"
      type={show ? 'text' : 'password'}
      autoComplete="current-password"
      required
      className={`${input} pr-12`}
    />
    <button
      type="button"
      onClick={() => setShow((current) => !current)}
      aria-label={show ? 'Hide password' : 'Show password'}
      title={show ? 'Hide password' : 'Show password'}
      className="absolute inset-y-0 right-0 flex items-center px-4 text-ink/50 hover:text-brand"
    >
      {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
    </button>
  </div>
</label>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button disabled={busy} className={buttonClass({}, 'w-full disabled:opacity-60')}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}
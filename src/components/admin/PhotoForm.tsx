'use client'

import { Spinner } from '@/components/ui/Pending'
import { useState, type FormEvent } from 'react'
import { addPhoto } from '@/app/admin/actions'
import { input } from '@/components/admin/InitiativeForm'
import { upload } from '@/components/admin/upload'
import { buttonClass } from '@/components/ui/Button'

export function PhotoForm() {
  const [status, setStatus] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const files = data.getAll('files') as File[]
    try {
      for (const [n, file] of files.entries()) {
        setStatus(`Uploading ${n + 1} of ${files.length}…`)
        await addPhoto({ ...(await upload(file)), caption: String(data.get('caption')), year: String(data.get('year')) })
      }
      form.reset()
      setStatus('Done')
    } catch (err) {
      setStatus(`Upload failed: ${(err as Error).message}`)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/10 md:grid-cols-2">
      <label className="block text-sm font-medium md:col-span-2">Photos<input name="files" type="file" accept="image/*" multiple required className={input} /></label>
      <label className="block text-sm font-medium">Caption<input name="caption" required className={input} /></label>
      <label className="block text-sm font-medium">Year<input name="year" required className={input} /></label>
      <button disabled={status.startsWith('Uploading')} className={buttonClass({ size: 'sm' }, 'inline-flex items-center gap-2 justify-self-start')}>{status.startsWith('Uploading') && <Spinner />}Upload</button>
      <p role="status">{status}</p>
    </form>
  )
}

'use client'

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
    const files = (data.getAll('files') as File[]).filter(
      (file) => file.size > 0
    )

    if (!files.length) {
      setStatus('Please select at least one photo.')
      return
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    const maxSize = 3 * 1024 * 1024

    for (const file of files) {
      if (!allowedTypes.includes(file.type)) {
        setStatus('Only JPG, PNG and WebP images are accepted.')
        return
      }

      if (file.size > maxSize) {
        setStatus(`${file.name} exceeds the 3 MB limit.`)
        return
      }
    }

    try {
      for (const [n, file] of files.entries()) {
        setStatus(`Uploading ${n + 1} of ${files.length}…`)

        await addPhoto({
          ...(await upload(file)),
          caption: String(data.get('caption')),
          year: String(data.get('year')),
        })
      }

      form.reset()
      setStatus('Done')
    } catch (err) {
      setStatus(`Upload failed: ${(err as Error).message}`)
    }
  }

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/10 md:grid-cols-2"
    >
      <label className="block text-sm font-medium md:col-span-2">
        Photos
        <input
          name="files"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          required
          className={input}
        />
        <span className="mt-1 block text-xs font-normal text-ink/60">
          JPG, PNG or WebP. Maximum 3 MB per image. Images are automatically compressed before upload.
        </span>
      </label>

      <label className="block text-sm font-medium">
        Caption
        <input name="caption" required className={input} />
      </label>

      <label className="block text-sm font-medium">
        Year
        <input name="year" required className={input} />
      </label>

      <button
        disabled={status.startsWith('Uploading')}
        className={buttonClass({ size: 'sm' }, 'justify-self-start')}
      >
        Upload
      </button>

      <p role="status" aria-live="polite">
        {status}
      </p>
    </form>
  )
}

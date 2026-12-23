'use client'

import { ImageUp } from 'lucide-react'
import { useState } from 'react'

// Each box keeps its own status, so one upload never shows on the others
export function ImageDrop({ label, src, onFile }: { label: string; src: string; onFile: (file: File) => Promise<void> }) {
  const [status, setStatus] = useState('')

  return (
    <div className="font-medium">
      <p className="mb-1">{label}</p>
      <label className="group relative block cursor-pointer overflow-hidden rounded-lg border border-dashed border-ink/20 focus-within:border-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src && <img src={src} alt="" className="h-36 w-full object-cover" />}
        <span className="flex items-center justify-center gap-2 py-3 text-ink/60 group-hover:text-brand">
          <ImageUp className="size-4" />{src ? 'Change photo' : 'Upload photo'}
        </span>
        <input type="file" accept="image/*" className="sr-only" onChange={async (e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (!file) return
          setStatus('Uploading…')
          try {
            await onFile(file)
            setStatus('Uploaded. Remember to save.')
          } catch (err) {
            setStatus(`Upload failed: ${(err as Error).message}`)
          }
        }} />
      </label>
      <p role="status" className="text-xs font-normal text-ink/60">{status}</p>
    </div>
  )
}

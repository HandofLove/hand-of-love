'use client'

import { LoaderCircle, Trash2 } from 'lucide-react'
import { useRef } from 'react'
import { useFormStatus } from 'react-dom'
import { iconButton } from '@/components/admin/icons'

// Reads the progress of the form it sits in
function Actions({ onCancel }: { onCancel: () => void }) {
  const { pending } = useFormStatus()

  return (
    <>
      <button type="button" disabled={pending} onClick={onCancel} className="rounded-lg px-4 py-2 text-ink ring-1 ring-ink/15 hover:bg-mist">Cancel</button>
      <button disabled={pending} className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-white hover:bg-red-800">
        {pending && <LoaderCircle className="size-4 animate-spin" />}
        {pending ? 'Deleting…' : 'Delete'}
      </button>
    </>
  )
}

export function DeleteButton({ action, name, label }: { action: () => Promise<void>; name: string; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" title={`Delete ${name}`} aria-label={`Delete ${name}`} onClick={() => dialog.current?.showModal()}
        className={label ? 'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-700 ring-1 ring-red-200 hover:bg-red-50' : `${iconButton} text-red-700 hover:bg-red-50`}>
        <Trash2 className="size-4" />
        {label}
      </button>
      <dialog ref={dialog} className="m-auto w-[min(92vw,24rem)] rounded-2xl p-6 text-left shadow-xl backdrop:bg-ink/50">
        <h2 className="text-lg font-semibold text-ink">Delete “{name}”?</h2>
        <p className="mt-2 text-sm text-ink/70">This cannot be undone.</p>
        <form action={action} className="mt-6 flex justify-end gap-3 text-sm font-medium">
          <Actions onCancel={() => dialog.current?.close()} />
        </form>
      </dialog>
    </>
  )
}

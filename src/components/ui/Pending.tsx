'use client'

import { LoaderCircle } from 'lucide-react'
import { useLinkStatus } from 'next/link'
import type { ReactNode } from 'react'
import { useFormStatus } from 'react-dom'

export const Spinner = () => <LoaderCircle aria-label="Loading" className="inline size-4 shrink-0 animate-spin" />

// Place inside a <Link>: shows a spinner while the next page is loading
export function LinkSpinner({ children = null }: { children?: ReactNode }) {
  return useLinkStatus().pending ? <Spinner /> : children
}

// Place inside a <form action>: shows a spinner while the action runs
export function SubmitButton({ children, busy, className }: { children: ReactNode; busy: string; className?: string }) {
  const { pending } = useFormStatus()
  return (
    <button disabled={pending} className={className}>
      {pending ? <span className="inline-flex items-center gap-2"><Spinner />{busy}</span> : children}
    </button>
  )
}

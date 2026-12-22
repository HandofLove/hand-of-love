'use client'

import Image from 'next/image'
import { useRef, useState, type KeyboardEvent } from 'react'
import { Photo } from '@/components/ui/Photo'
import { cn } from '@/lib/cn'
import type { GalleryItem } from '@/lib/gallery'

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const years = [...new Set(items.map((i) => i.year))]
  const [year, setYear] = useState('All')
  const [open, setOpen] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)

  const shown = year === 'All' ? items : items.filter((i) => i.year === year)
  const current = shown[open]
  const step = (d: number) => setOpen((open + d + shown.length) % shown.length)

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {['All', ...years].map((y) => (
          <button
            key={y}
            aria-pressed={year === y}
            onClick={() => setYear(y)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              year === y ? 'border-ink bg-ink text-white' : 'border-ink/20 hover:border-ink',
            )}
          >
            {y}
          </button>
        ))}
      </div>
      <div className="columns-2 gap-4 md:columns-3">
        {shown.map(({ id, src, caption, ratio }, n) => (
          <figure key={id} className="mb-4 break-inside-avoid">
            <button
              onClick={() => { setOpen(n); dialog.current?.showModal() }}
              aria-label={`Open photo: ${caption}`}
              className="block w-full overflow-hidden"
            >
              <Photo src={src} alt={caption} sizes="(min-width: 768px) 33vw, 50vw" reveal parallax className={ratio} />
            </button>
            <figcaption className="mt-2 text-sm text-ink/70">{caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(94vw,64rem)] bg-ink p-0 text-white backdrop:bg-black/80"
      >
        {current && (
          <div>
            <div className="relative h-[70vh]">
              <Image src={current.src} alt={current.caption} fill sizes="94vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <p>{current.caption}, {current.year}</p>
              <div className="flex gap-2">
                <button aria-label="Previous photo" onClick={() => step(-1)} className="size-10 rounded-full border border-white/50 hover:bg-white hover:text-ink">‹</button>
                <button aria-label="Next photo" onClick={() => step(1)} className="size-10 rounded-full border border-white/50 hover:bg-white hover:text-ink">›</button>
                <button onClick={() => dialog.current?.close()} className="rounded-full border border-white/50 px-4 hover:bg-white hover:text-ink">Close</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}

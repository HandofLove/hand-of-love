import type { ReactNode } from 'react'
import { Photo } from '@/components/ui/Photo'

type Props = { title: string; image?: string; children?: ReactNode }

export function PageHeader({ title, image, children }: Props) {
  return (
    <header className="relative flex min-h-[26rem] items-end overflow-hidden bg-ink text-white md:min-h-[32rem]">
      {image && <Photo src={image} alt="" sizes="100vw" preload kenburns className="absolute inset-0 opacity-70" />}
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/30" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 md:pb-16">
        <h1 className="max-w-3xl font-display text-hero">{title}</h1>
        {children && <p className="mt-4 max-w-xl text-lg/relaxed text-white/80">{children}</p>}
      </div>
    </header>
  )
}

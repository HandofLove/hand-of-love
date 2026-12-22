'use client'

import { useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/cn'
import { Paragraphs } from '@/components/ui/Paragraphs'
import type { Chapter } from '@/lib/content'

export function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.getAttribute('data-n')))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [chapters.length])

  return (
    <Section tone="mist">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
        <div className="relative hidden lg:block">
          <div className="sticky top-28 h-[70svh]">
            {chapters.map(({ year, image }, n) => (
              <Photo
                key={n}
                src={image}
                alt=""
                sizes="50vw"
                className={cn('absolute inset-0 transition-opacity duration-700', n === active ? 'opacity-100' : 'opacity-0')}
              />
            ))}
          </div>
        </div>
        <div>
          {chapters.map(({ year, title, image, text }, n) => (
            <article
              key={n}
              data-n={n}
              ref={(el) => { items.current[n] = el }}
              className="flex flex-col justify-center gap-5 py-10 lg:min-h-[85svh]"
            >
              <Photo src={image} alt="" reveal className="aspect-[4/3] lg:hidden" />
              <p className="font-display text-5xl italic text-brand">{year}</p>
              <h2 className="font-display text-h2">{title}</h2>
              <div className="max-w-md space-y-4 text-ink/75">
                <Paragraphs text={text} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

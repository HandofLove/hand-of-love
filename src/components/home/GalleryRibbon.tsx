import Link from 'next/link'
import { Photo } from '@/components/ui/Photo'
import { getContent } from '@/lib/content'
import { getGallery } from '@/lib/gallery'

export async function GalleryRibbon() {
  const items = await getGallery()
  const c = await getContent('home')
  const rows = [items, [...items].reverse()]

  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto mb-12 flex max-w-6xl items-end justify-between gap-6 px-6">
        <h2 className="font-display text-h2">{c.galleryHeading}</h2>
        <Link href="/gallery" className="text-sm underline underline-offset-4 hover:text-brand">View the gallery</Link>
      </div>
      <div className="space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="marquee-wrap overflow-hidden">
            <div
              className="marquee flex w-max gap-4"
              style={{ ['--dur' as string]: `${r ? 60 : 50}s`, animationDirection: r ? 'reverse' : 'normal' }}
            >
              {[...row, ...row, ...row, ...row].map(({ id, src, caption, ratio }, i) => (
                <Photo key={`${id}-${i}`} src={src} alt={caption} sizes="320px" className={`h-56 shrink-0 md:h-72 ${ratio}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

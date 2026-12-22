import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { getGallery } from '@/lib/gallery'

export const metadata: Metadata = { title: 'Gallery' }

export default async function Gallery() {
  const c = await getContent('gallery')
  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <Section>
        <GalleryGrid items={await getGallery()} />
      </Section>
    </>
  )
}

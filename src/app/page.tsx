import { getContent } from '@/lib/content'
import { GalleryRibbon } from '@/components/home/GalleryRibbon'
import { GiveBand } from '@/components/home/GiveBand'
import { Hero } from '@/components/home/Hero'
import { Ribbon } from '@/components/home/Ribbon'
import { StoryScroll } from '@/components/home/StoryScroll'
import { InitiativeList } from '@/components/initiatives/InitiativeList'
import { FeatureRow } from '@/components/ui/FeatureRow'
import { Section } from '@/components/ui/Section'


export default async function Home() {
  const c = await getContent('home')
  return (
    <>
      <Hero />
      <Ribbon />
      <StoryScroll chapters={c.chapters} />
      <FeatureRow title={c.packTitle} image={c.packImage} flip>
        <p>{c.packIntro}</p>
        <ul className="divide-y divide-ink/15 border-y border-ink/15 font-display text-3xl text-ink">
          {c.pack.map((item) => (
            <li key={item} className="py-4">{item}</li>
          ))}
        </ul>
        <p>{c.packOutro}</p>
      </FeatureRow>
      <Section tone="mist">
        <h2 className="mb-12 font-display text-h2">{c.initiativesHeading}</h2>
        <InitiativeList />
      </Section>
      <GiveBand />
      <GalleryRibbon />
    </>
  )
}

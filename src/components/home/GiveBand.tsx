import { getContent } from '@/lib/content'
import { LinkButton } from '@/components/ui/Button'
import { DonateButton } from '@/components/ui/DonateButton'
import { Photo } from '@/components/ui/Photo'

export async function GiveBand() {
  const c = await getContent('home')
  return (
    <section className="relative isolate overflow-hidden bg-ink py-28 text-white md:py-36">
      <Photo src={c.giveImage} alt="" sizes="100vw" parallax className="absolute inset-0 -z-10 opacity-40" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/70 to-ink/30" />
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-6 md:grid-cols-[1.3fr_1fr]">
        <div className="max-w-xl">
          <h2 className="font-display text-hero">{c.giveHeading}</h2>
          <p className="mt-5 text-lg/relaxed text-white/80">
            {c.giveText}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <DonateButton tone="light" />
          <LinkButton href="/give" tone="outline">Other ways to give</LinkButton>
        </div>
      </div>
    </section>
  )
}

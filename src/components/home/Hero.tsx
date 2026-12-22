import { getContent } from '@/lib/content'
import { LinkButton } from '@/components/ui/Button'
import { ArchPhoto } from '@/components/ui/ArchPhoto'
import { DonateButton } from '@/components/ui/DonateButton'
import { Photo } from '@/components/ui/Photo'

export async function Hero() {
  const c = await getContent('home')
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display text-hero">
            {c.heroLine1}<br />{c.heroLine2}<br />
            <em className="text-sky">{c.heroLine3}</em>
          </h1>
          <p className="mt-6 max-w-md text-lg/relaxed text-white/75">
            {c.heroText}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <DonateButton tone="light" />
            <LinkButton href="/about" tone="outline">Our story</LinkButton>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg">
          <ArchPhoto src={c.heroImage} alt="A woman serving food from a pot" />
          <Photo src={c.heroCircle1} alt="" sizes="20vw" className="drift absolute -left-4 bottom-10 size-1/3 rounded-full border-4 border-ink" />
          <Photo src={c.heroCircle2} alt="" sizes="20vw" className="drift absolute -right-4 top-10 size-1/4 rounded-full border-4 border-ink [animation-delay:-4s]" />
        </div>
      </div>
    </section>
  )
}

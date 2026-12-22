import { getContent } from '@/lib/content'

export async function Ribbon() {
  const c = await getContent('home')
  const row = [...c.ribbon, ...c.ribbon]
  return (
    <div className="marquee-wrap overflow-hidden bg-brand py-5 text-white">
      <div className="marquee flex w-max gap-10 font-display text-2xl italic">
        {[...row, ...row].map((text, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {text}
            <span aria-hidden className="size-1.5 rounded-full bg-white/60" />
          </span>
        ))}
      </div>
    </div>
  )
}

import { Photo } from '@/components/ui/Photo'

export function ArchPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
      <div aria-hidden className="drift absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-sky/40" />
      <Photo src={src} alt={alt} sizes="(min-width: 1024px) 30vw, 80vw" preload kenburns className="absolute inset-0 rounded-t-full" />
    </div>
  )
}

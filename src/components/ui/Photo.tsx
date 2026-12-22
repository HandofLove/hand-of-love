import Image from 'next/image'
import { cn } from '@/lib/cn'

type Props = {
  src: string
  alt: string
  className?: string
  sizes?: string
  preload?: boolean
  focus?: string
  reveal?: boolean
  parallax?: boolean
  kenburns?: boolean
}

export function Photo({ src, alt, className, sizes = '(min-width: 768px) 50vw, 100vw', preload, focus, reveal, parallax, kenburns }: Props) {
  return (
    <div className={cn(!/\b(absolute|fixed|sticky)\b/.test(className ?? '') && 'relative', 'overflow-hidden bg-night', reveal && 'reveal', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        style={focus ? { objectPosition: focus } : undefined}
        className={cn('object-cover', parallax && 'parallax', kenburns && 'kenburns')}
      />
    </div>
  )
}

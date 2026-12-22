import { getContent } from '@/lib/content'
import { buttonClass } from '@/components/ui/Button'

type Props = { tone?: 'light' | 'primary' | 'outline' | 'quiet'; size?: 'md' | 'sm'; className?: string }

export async function DonateButton({ tone, size, className }: Props) {
  const c = await getContent('nav')
  return (
    <a
      href={c.donateUrl || '/contact'}
      {...(c.donateUrl && { target: '_blank', rel: 'noopener noreferrer' })}
      className={buttonClass({ tone, size }, className)}
    >
      {c.donateLabel}
    </a>
  )
}

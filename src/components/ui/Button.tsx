import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

const tones = {
  light: 'bg-white text-ink hover:bg-sky',
  primary: 'bg-brand text-white hover:bg-night',
  outline: 'border border-white/40 text-white hover:bg-white hover:text-ink',
  quiet: 'border border-ink/25 hover:border-brand hover:text-brand',
}
const sizes = { md: 'px-6 py-3', sm: 'px-4 py-2 text-sm' }

type Style = { tone?: keyof typeof tones; size?: keyof typeof sizes }

export const buttonClass = ({ tone = 'primary', size = 'md' }: Style, className?: string) =>
  cn('inline-block rounded-full font-medium transition-colors', tones[tone], sizes[size], className)

export function LinkButton({ tone, size, className, ...props }: ComponentProps<typeof Link> & Style) {
  return <Link className={buttonClass({ tone, size }, className)} {...props} />
}

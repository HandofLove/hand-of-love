'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react'

type Props = { links: { href: string; label: string }[]; give: string; donate: ReactNode }

export function Nav({ links, give, donate }: Props) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="hidden items-center gap-8 text-sm md:flex">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? 'page' : undefined}
            className="text-white/70 transition-colors hover:text-white aria-[current=page]:text-white"
          >
            {label}
          </Link>
        ))}
        {donate}
      </nav>
<button
  className="relative z-[102] flex size-10 items-center justify-center text-white md:hidden"
  aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
  aria-expanded={open}
  aria-controls="menu"
  onClick={() => setOpen(!open)}
>
  {open ? <X className="size-7" /> : <MenuIcon className="size-7" />}
</button>

{open && (
  <nav
    id="menu"
    aria-label="Mobile navigation"
    className="fixed inset-0 z-[101] flex min-h-dvh flex-col overflow-y-auto bg-ink px-7 pb-10 pt-28 md:hidden"
  >
    <div className="mb-8 border-b border-white/20 pb-4">
      <span className="text-xs font-medium uppercase tracking-[0.25em] text-sky-300">
        Explore
      </span>
    </div>

    <div className="flex flex-col">
      {[...links, { href: '/give', label: give }].map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          aria-current={pathname.startsWith(href) ? 'page' : undefined}
          className="group flex items-center gap-5 border-b border-white/15 py-5"
        >
          <span className="flex-1 font-display text-[clamp(2rem,8vw,3rem)] leading-none text-white transition-colors group-hover:text-sky-300 aria-[current=page]:text-sky-300">
            {label}
          </span>

          <ArrowUpRight className="size-5 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-300" />
        </Link>
      ))}
    </div>

    <div className="mt-8">
  {donate}
</div>

    <p className="mt-auto pt-10 text-sm text-white/40">
      Faith in action. Making a difference together.
    </p>
  </nav>
)}
    </>
  )
}

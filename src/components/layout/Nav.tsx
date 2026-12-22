'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'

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
  className="relative z-[102] py-2 text-sm md:hidden"
  aria-expanded={open}
  aria-controls="menu"
  onClick={() => setOpen(!open)}
>
  {open ? 'Close' : 'Menu'}
</button>

{open && (
  <nav
    id="menu"
    className="fixed inset-0 z-[101] flex min-h-dvh flex-col justify-center gap-6 overflow-y-auto bg-ink px-8 py-24 font-display text-4xl md:hidden"
  >
    {[...links, { href: '/give', label: give }].map(({ href, label }) => (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        className="block w-fit"
      >
        {label}
      </Link>
    ))}
  </nav>
)}
    </>
  )
}

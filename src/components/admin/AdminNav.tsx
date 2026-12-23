'use client'

import { LinkSpinner, Spinner } from '@/components/ui/Pending'
import { Inbox, ExternalLink, HeartHandshake, House, Images, Info, LayoutList, LogOut, Mail, PanelBottom, PanelTop, Type } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { browserClient } from '@/lib/supabase/client'
import { cn } from '@/lib/cn'

// Headings are labels only; every destination is always visible
const groups: { title: string; links: [string, string, keyof typeof icons][] }[] = [
  { title: 'Home', links: [['/admin/pages/home', 'Home page', 'Home'], ['/admin/pages/give', 'Ways to give', 'Give']] },
  { title: 'Initiatives', links: [['/admin/initiatives', 'All initiatives', 'List'], ['/admin/pages/initiatives', 'Page heading & text', 'Text']] },
  { title: 'Gallery', links: [['/admin/gallery', 'Photos', 'Gallery'], ['/admin/pages/gallery', 'Page heading & text', 'Text']] },
  { title: 'Get involved', links: [['/admin/pages/involved', 'Page heading & text', 'Text'], ['/admin/forms', 'Forms & responses', 'Inbox']] },
  { title: 'Other pages', links: [['/admin/pages/about', 'About', 'About'], ['/admin/pages/contact', 'Contact', 'Contact']] },
  { title: 'On every page', links: [['/admin/pages/nav', 'Navigation bar', 'Nav'], ['/admin/pages/footer', 'Footer', 'Footer']] },
]

const icons = { Home: House, About: Info, List: LayoutList, Text: Type, Gallery: Images, Give: HeartHandshake, Contact: Mail, Nav: PanelTop, Footer: PanelBottom, Inbox }

const item = 'flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors'
const idle = 'text-white/65 hover:bg-white/5 hover:text-white'

export function AdminNav() {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  const [leaving, setLeaving] = useState(false)
  if (path === '/admin/login') return null

  return (
    <aside className="flex flex-col gap-5 bg-ink px-3 py-4 text-white md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:overflow-y-auto">
      <div className="flex items-center justify-between md:justify-center">
        <Image src="/logo-sky.png" alt="Hand of Love" width={200} height={105} className="h-11 w-auto" />
        <button className="text-sm font-medium md:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      </div>
      <nav className={cn('space-y-5 md:block', !menu && 'hidden')}>
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-2.5 pb-1 text-[11px] font-medium uppercase tracking-wider text-white/35">{group.title}</p>
            {group.links.map(([href, label, icon]) => {
              const active = href === '/admin/initiatives' ? path.startsWith(href) : path === href
              const Icon = icons[icon]
              return (
                <Link key={href} href={href} onClick={() => setMenu(false)} aria-current={active ? 'page' : undefined} className={cn(item, active ? 'bg-white/10 text-white' : idle)}>
                  <Icon className={cn('size-4', active && 'text-sky')} />
                  {label}
                  <LinkSpinner />
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="border-t border-white/10 pt-3 md:mt-auto">
        <Link href="/" className={cn(item, idle)}><ExternalLink className="size-4" />View website</Link>
        <button disabled={leaving} onClick={async () => { setLeaving(true); await browserClient().auth.signOut(); window.location.replace('/admin/login') }} className={cn(item, idle, 'w-full')}>
          {leaving ? <Spinner /> : <LogOut className="size-4" />}{leaving ? 'Signing out…' : 'Sign out'}
        </button>
      </div>
    </aside>
  )
}

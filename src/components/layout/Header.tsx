import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import { Nav } from '@/components/layout/Nav'
import { DonateButton } from '@/components/ui/DonateButton'
import { getContent, menu } from '@/lib/content'
import { site } from '@/lib/site'

export async function Header() {
  const c = await getContent('nav')
  const footer = await getContent('footer')
  return (
    <header className="site-header fixed inset-x-0 top-0 z-[100] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label={site.name} className="site-logo">
          <Image src="/logo-sky.png" alt={`${site.name}, powered by ${site.parent}`} width={216} height={114} className="h-16 w-auto md:h-[5.5rem]" />
        </Link>
        <Suspense>
          <Nav links={menu(c)} give={footer.giveLabel} donate={<DonateButton tone="light" size="sm" />} />
        </Suspense>
      </div>
    </header>
  )
}

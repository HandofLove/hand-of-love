import { getContent, menu } from '@/lib/content'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/site'

export async function Footer() {
  const c = await getContent('footer')
  const links = menu(c)
  return (
    <footer className="bg-ink py-16 text-white/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <Image src="/logo-sky.png" alt={`${site.name}, powered by ${site.parent}`} width={200} height={105} />
          <nav className="flex flex-col gap-3 text-sm">
            {[...links, { href: '/give', label: c.giveLabel }].map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-white">{label}</Link>
            ))}
          </nav>
          <div className="space-y-3 text-sm">
            <a href={`mailto:${c.email}`} className="hover:text-white">{c.email}</a>
            <p className="text-white/50">{c.poweredBy}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

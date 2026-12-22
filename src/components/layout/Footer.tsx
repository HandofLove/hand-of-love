import { getContent, menu } from '@/lib/content'
import { siFacebook, siInstagram, siTiktok, siX, siYoutube } from 'simple-icons'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/site'

export async function Footer() {
  const c = await getContent('footer')
  const links = menu(c)
  const { email } = await getContent('contact')
  const social = ([['Instagram', c.instagramLink, siInstagram], ['Facebook', c.facebookLink, siFacebook], ['X', c.xLink, siX], ['TikTok', c.tiktokLink, siTiktok], ['YouTube', c.youtubeLink, siYoutube], ['LinkedIn', c.linkedinLink, null]] as const).filter(([, url]) => /^https?:/.test(url))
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
            <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
            <ul className="flex gap-3">
              {social.map(([name, url, icon]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noreferrer" aria-label={name} className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                    {icon ? <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-current"><path d={icon.path} /></svg> : <span aria-hidden className="font-bold">in</span>}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-white/50">{c.poweredBy}</p>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">{c.copyright}</p>
      </div>
    </footer>
  )
}

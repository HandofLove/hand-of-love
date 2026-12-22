import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { getContent } from '@/lib/content'

export const metadata: Metadata = { title: 'Contact' }

export default async function Contact() {
  const c = await getContent('contact')
  const details = [
    { Icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
    { Icon: Phone, label: 'Phone', value: c.phone, href: `tel:${c.phone.replace(/[^+\d]/g, '')}` },
    { Icon: MapPin, label: 'Address', value: c.address },
    { Icon: Clock, label: 'Hours', value: c.hours },
  ].filter((d) => d.value)

  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>{c.intro}</PageHeader>
      <Section>
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-5">
          {details.map(({ Icon, label, value, href }) => (
            <li key={label} className="w-full rounded-2xl bg-mist p-8 text-center sm:w-72">
              <Icon className="mx-auto size-7 text-brand" />
              <p className="mt-3 font-semibold">{label}</p>
              {href ? <a href={href} className="break-words text-brand underline underline-offset-4">{value}</a> : <p>{value}</p>}
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}

import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { MailForm } from '@/components/forms/MailForm'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Tabs } from '@/components/ui/Tabs'

export const metadata: Metadata = { title: 'Get involved' }

const tabs = (c: { volunteerText: string; partnerText: string }, to: string) => [
  {
    id: 'volunteer',
    label: 'Volunteer',
    content: (
      <>
        <p className="mb-6 max-w-xl text-ink/80">{c.volunteerText}</p>
        <MailForm
          to={to}
          subject="Volunteer"
          submit="Send my details"
          fields={[
            { name: 'name', label: 'Your name', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'phone', label: 'Phone', type: 'tel' },
            { name: 'message', label: 'How would you like to help?', type: 'textarea' },
          ]}
        />
      </>
    ),
  },
  {
    id: 'partner',
    label: 'Partner with us',
    content: (
      <>
        <p className="mb-6 max-w-xl text-ink/80">{c.partnerText}</p>
        <MailForm
          to={to}
          subject="Partnership"
          submit="Start the conversation"
          fields={[
            { name: 'name', label: 'Your name', required: true },
            { name: 'organisation', label: 'Organisation (if any)' },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'message', label: 'Your idea', type: 'textarea' },
          ]}
        />
      </>
    ),
  },
]

export default async function GetInvolved() {
  const c = await getContent('involved')
  const s = await getContent('footer')
  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <Section>
        <Tabs tabs={tabs(c, s.email)} />
      </Section>
    </>
  )
}

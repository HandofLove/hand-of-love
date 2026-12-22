import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { MailForm } from '@/components/forms/MailForm'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Contact' }

export default async function Contact() {
  const c = await getContent('contact')
  const s = await getContent('footer')
  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <Section>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <MailForm
            subject="Message from the website"
            to={s.email}
            submit="Send message"
            fields={[
              { name: 'name', label: 'Your name', required: true },
              { name: 'email', label: 'Email', type: 'email', required: true },
              { name: 'message', label: 'Message', type: 'textarea', required: true },
            ]}
          />
          <div className="space-y-2 text-ink/80">
            <p className="font-semibold text-ink">Email</p>
            <a href={`mailto:${s.email}`} className="text-brand underline underline-offset-4">{s.email}</a>
            <p className="pt-6 text-sm">Hand of Love is powered by {site.parent}.</p>
          </div>
        </div>
      </Section>
    </>
  )
}

import { getContent } from '@/lib/content'
import type { Metadata } from 'next'
import { QuestionForm } from '@/components/forms/QuestionForm'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Tabs } from '@/components/ui/Tabs'

export const metadata: Metadata = { title: 'Get involved' }

type Copy = { volunteerText: string; partnerText: string }

async function tabs(c: Copy) {
  return Promise.all(
    ([['volunteer', 'Volunteer', c.volunteerText], ['partner', 'Partner with us', c.partnerText]] as const).map(async ([id, label, text]) => {
      const f = await getContent(id)
      return {
        id,
        label,
        content: (
          <>
            <p className="mb-6 max-w-xl text-ink/80">{text}</p>
            <QuestionForm form={id} questions={f.questions} submit={f.submitText} thanks={f.thanksText} />
          </>
        ),
      }
    }),
  )
}

export default async function GetInvolved() {
  const c = await getContent('involved')
  return (
    <>
      <PageHeader title={c.title} image={c.bannerImage}>
        {c.intro}
      </PageHeader>
      <Section>
        <Tabs tabs={await tabs(c)} />
      </Section>
    </>
  )
}

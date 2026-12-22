import { LinkButton } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" />
      <Section>
        <p className="mb-6 text-lg text-ink/80">That page does not exist. Head back to the start.</p>
        <LinkButton href="/">Go home</LinkButton>
      </Section>
    </>
  )
}

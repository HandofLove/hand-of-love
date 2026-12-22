'use client'

import { Trash2 } from 'lucide-react'
import { useState, useTransition } from 'react'
import { savePage } from '@/app/admin/actions'
import { iconButton } from '@/components/admin/icons'
import { ImageDrop } from '@/components/admin/ImageDrop'
import { input } from '@/components/admin/InitiativeForm'
import { upload } from '@/components/admin/upload'
import { buttonClass } from '@/components/ui/Button'

type Value = string | string[] | Fields[]
type Fields = { [key: string]: Value }

const footerLinks: Record<string, string> = { aboutLabel: 'About', initiativesLabel: 'Initiatives', galleryLabel: 'Gallery', involvedLabel: 'Get involved', contactLabel: 'Contact', giveLabel: 'Ways to give' }
const label = (k: string) => footerLinks[k] ? `Text of the link to the ${footerLinks[k]} page` : k.replace(/([A-Z0-9]+)/g, ' $1').replace(/^./, (c) => c.toUpperCase())

function Group({ value, onChange }: { value: Fields; onChange: (v: Fields) => void }) {
  const [status, setStatus] = useState('')

  return Object.entries(value).map(([k, v]) => {
    const set = (next: Value) => onChange({ ...value, [k]: next })
    if (Array.isArray(v) && typeof v[0] === 'object') {
      const items = v as Fields[]
      return (
        <fieldset key={k} className="space-y-4">
          <legend>{label(k)}</legend>
          {items.map((item, n) => (
            <div key={n} className="space-y-3 rounded-lg border border-ink/20 p-4">
              <Group value={item} onChange={(next) => set(items.map((old, i) => (i === n ? next : old)))} />
              {items.length > 1 && <button type="button" title="Remove" aria-label="Remove" className={`${iconButton} text-red-700 hover:bg-red-50`} onClick={() => set(items.filter((_, i) => i !== n))}><Trash2 className="size-4" /></button>}
            </div>
          ))}
          <button type="button" className="underline" onClick={() => set([...items, Object.fromEntries(Object.keys(items[0]).map((f) => [f, f === 'image' ? items[0][f] : '']))])}>Add another</button>
        </fieldset>
      )
    }
    if (/image|circle/i.test(k)) {
      return (
        <ImageDrop key={k} label={label(k)} src={v as string} status={status} onFile={async (file) => {
          setStatus('Uploading…')
          try { set((await upload(file)).url); setStatus('Uploaded. Remember to save.') }
          catch (err) { setStatus(`Upload failed: ${(err as Error).message}`) }
        }} />
      )
    }
    const choices = k === 'type' ? ['Short answer', 'Long answer', 'Email', 'Phone', 'Multiple choice'] : k === 'required' ? ['No', 'Yes'] : null
    if (choices) {
      return (
        <label key={k} className="block">
          {label(k)}
          <select className={input} value={v as string} onChange={(e) => set(e.target.value)}>
            {choices.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      )
    }
    const list = Array.isArray(v)
    return (
      <label key={k} className="block">
        {label(k)}{list && ' (one per line)'}{k === 'options' && ' (for multiple choice, separated by commas)'}
        <textarea rows={list || String(v).length > 70 ? 5 : 1} className={input} value={list ? (v as string[]).join('\n') : (v as string)} onChange={(e) => set(list ? e.target.value.split('\n') : e.target.value)} />
      </label>
    )
  })
}

// A field belongs to the first section whose words its name starts with
const sections: [string, RegExp][] = [
  ['Top of the page', /^(hero|title|intro$|banner)/],
  ['Moving words', /^ribbon/],
  ['Story', /^chapters/],
  ['Meal pack', /^pack/],
  ['Introduction', /^lead/],
  ['Why we started', /^why/],
  ['Motto', /^motto/],
  ['Our foundation', /^foundation/],
  ['Form questions', /^(questions|submit|thanks)/],
  ['Social media links', /Link$/],
  ['Where we serve', /^areas/],
  ['Partners', /^partner[sT]/],
  ['Volunteers', /^volunteer/],
  ['Giving', /^(online|other|give[HTI])/],
  ['Section headings', /^(initiativesHeading|galleryHeading)/],
  ['Closing banner', /^cta/],
  ['Links to pages', /Label$/],
  ['Donation link', /^donateUrl/],
  ['Contact details', /^(email|phone|address|hours)/],
  ['Small print', /^(poweredBy|copyright)/],
]

export function ContentForm({ page, initial }: { page: string; initial: Fields }) {
  const [value, setValue] = useState(initial)
  const [status, setStatus] = useState('')
  const [pending, start] = useTransition()

  const grouped = new Map<string, string[]>()
  for (const k of Object.keys(value)) {
    const name = sections.find(([, test]) => test.test(k))?.[0] ?? 'Other'
    grouped.set(name, [...(grouped.get(name) ?? []), k])
  }
  const id = (name: string) => name.toLowerCase().replaceAll(' ', '-')

  return (
    <div className="space-y-5">
      {grouped.size > 1 && (
        <nav aria-label="Jump to section" className="flex flex-wrap gap-2 text-sm">
          {[...grouped.keys()].map((name) => (
            <a key={name} href={`#${id(name)}`} className="rounded-full bg-white px-3 py-1.5 ring-1 ring-ink/10 hover:ring-brand">{name}</a>
          ))}
        </nav>
      )}
      {[...grouped].map(([name, keys]) => (
        <section key={name} id={id(name)} className="grid scroll-mt-4 gap-4 border-t border-ink/10 pt-6 lg:grid-cols-[11rem_1fr]">
          <h2 className="font-semibold">{name}</h2>
          <div className="space-y-4 rounded-xl border border-ink/10 bg-white p-5 font-medium">
          <Group value={Object.fromEntries(keys.map((k) => [k, value[k]]))} onChange={(next) => { setValue((old) => ({ ...old, ...next })); setStatus('') }} />
          </div>
        </section>
      ))}
      <div className="sticky bottom-0 flex items-center justify-end gap-4 border-t border-ink/10 bg-white/95 py-3 backdrop-blur">
        <p role="status" className="text-sm">{status}</p>
        <button disabled={pending} className={buttonClass({ size: 'sm' }, 'mr-3')} onClick={() => start(async () => setStatus(await savePage(page, value)))}>
          {pending ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </div>
  )
}

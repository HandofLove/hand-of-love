'use client'

import { Spinner } from '@/components/ui/Pending'
import { Bold, Heading2, Italic, Link as LinkIcon, List } from 'lucide-react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useActionState, useState, startTransition, type FormEvent } from 'react'
import { saveInitiative } from '@/app/admin/actions'
import { iconButton } from '@/components/admin/icons'
import { ImageDrop } from '@/components/admin/ImageDrop'
import { upload } from '@/components/admin/upload'
import { buttonClass } from '@/components/ui/Button'

const card = 'space-y-4 rounded-xl border border-ink/10 bg-white p-5'
export const input = 'mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2 font-normal outline-none focus:border-brand focus:ring-3 focus:ring-brand/15'

export type Row = {
  id: string; slug: string; title: string; year: string; area: string; summary: string
  cover_image: string | null; body: object | null; photos?: string[]; facts: { label: string; value: string }[]; published: boolean
}

export function InitiativeForm({ row }: { row: Row | null }) {
  const [error, action, pending] = useActionState(saveInitiative.bind(null, row?.id ?? null), '')
  const [cover, setCover] = useState(row?.cover_image ?? '')
  const [status, setStatus] = useState('')
  const [photos, setPhotos] = useState(row?.photos ?? [])
  const editor = useEditor({
    extensions: [StarterKit],
    content: row?.body ?? '',
    immediatelyRender: false,
    editorProps: { attributes: { class: 'min-h-64 p-4 space-y-4 [&_h2]:font-display [&_h2]:text-3xl [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5', 'aria-label': 'Story' } },
  })
  useEditorState({ editor, selector: ({ editor }) => editor?.state.selection.from })

  const tools = [
    ['Bold', Bold, () => editor?.chain().focus().toggleBold().run()],
    ['Italic', Italic, () => editor?.chain().focus().toggleItalic().run()],
    ['Heading', Heading2, () => editor?.chain().focus().toggleHeading({ level: 2 }).run()],
    ['List', List, () => editor?.chain().focus().toggleBulletList().run()],
    ['Link', LinkIcon, () => {
      const href = window.prompt('Link address (leave empty to remove)')
      if (href === null) return
      const chain = editor?.chain().focus()
      if (href) chain?.setLink({ href }).run()
      else chain?.unsetLink().run()
    }],
  ] as const

  // onSubmit instead of action= so the fields keep their values if saving fails
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editor) return
    const data = new FormData(e.currentTarget)
    data.set('body', JSON.stringify(editor.getJSON()))
    startTransition(() => action(data))
  }

  return (
    <form onSubmit={submit}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display">{row ? 'Edit initiative' : 'New initiative'}</h1>
        <button disabled={pending || status === 'Uploading…'} className={buttonClass({ size: 'sm' }, 'inline-flex items-center gap-2')}>{pending && <Spinner />}{pending ? 'Saving…' : 'Save initiative'}</button>
      </div>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-red-700">{error}</p>}
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_18rem]">
        <div className={card}>
          <input name="title" required aria-label="Title" placeholder="Initiative title" defaultValue={row?.title} className="w-full text-2xl font-semibold tracking-tight outline-none placeholder:text-ink/30" />
          <label className="block font-medium">Short summary<textarea name="summary" rows={2} defaultValue={row?.summary} className={input} /></label>
          <div>
            <p className="mb-1 font-medium">Story</p>
            <div className="rounded-lg border border-ink/15 focus-within:border-brand">
              <div className="flex gap-1 border-b border-ink/10 p-1">
                {tools.map(([label, Icon, run]) => (
                  <button key={label} type="button" title={label} aria-label={label} onClick={run} className={`${iconButton} text-ink/70 hover:bg-mist hover:text-ink`}><Icon className="size-4" /></button>
                ))}
              </div>
              <EditorContent editor={editor} />
            </div>
          </div>
          <div>
            <p className="mb-1 font-medium">Photos on this initiative’s page</p>
            <input type="file" accept="image/*" multiple aria-label="Add photos" onChange={async (e) => {
              const files = [...(e.target.files ?? [])]
              e.target.value = ''
              setStatus('Uploading…')
              try {
                for (const file of files) {
                  const { url } = await upload(file)
                  setPhotos((old) => [...old, url])
                }
                setStatus('Uploaded')
              } catch (err) { setStatus(`Upload failed: ${(err as Error).message}`) }
            }} />
            <div className="mt-3 flex flex-wrap gap-2">
              {photos.map((src) => (
                <button key={src} type="button" title="Remove photo" onClick={() => setPhotos(photos.filter((p) => p !== src))} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="size-20 rounded-lg object-cover" />
                  <span className="absolute right-1 top-1 rounded bg-white px-1 text-red-700">×</span>
                </button>
              ))}
            </div>
            <p role="status" className="text-xs text-ink/60">{status}</p>
            <input type="hidden" name="photos" value={JSON.stringify(photos)} />
          </div>
        </div>
        <div className="space-y-5">
          <div className={card}>
            <label className="flex items-center justify-between font-medium">Published<input type="checkbox" name="published" defaultChecked={row?.published} className="size-4 accent-brand" /></label>
          </div>
          <div className={card}>
            <ImageDrop label="Cover photo" src={cover} onFile={async (file) => {
              setStatus('Uploading…')
              try { setCover((await upload(file)).url) }
              finally { setStatus('') }
            }} />
            <input type="hidden" name="cover_image" value={cover} />
          </div>
          <div className={card}>
            {(['year', 'area', 'slug'] as const).map((k) => (
              <label key={k} className="block font-medium">
                {k === 'slug' ? 'Web address (optional)' : k[0].toUpperCase() + k.slice(1)}
                <input name={k} defaultValue={row?.[k] ?? ''} className={input} />
              </label>
            ))}
            <label className="block font-medium">Facts<span className="block text-xs font-normal text-ink/50">One per line, as Label: value</span>
              <textarea name="facts" rows={5} defaultValue={row?.facts.map((f) => `${f.label}: ${f.value}`).join('\n')} className={input} />
            </label>
          </div>
        </div>
      </div>
    </form>
  )
}

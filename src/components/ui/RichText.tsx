import type { JSONContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { renderToReactElement } from '@tiptap/static-renderer/pm/react'
import { cn } from '@/lib/cn'

const rich = 'space-y-5 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-ink [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4'

export function RichText({ doc, className }: { doc: JSONContent; className?: string }) {
  return <div className={cn(rich, className)}>{renderToReactElement({ content: doc, extensions: [StarterKit] })}</div>
}

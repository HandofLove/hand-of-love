import { ImageUp } from 'lucide-react'

export function ImageDrop({ label, src, status, onFile }: { label: string; src: string; status: string; onFile: (file: File) => void }) {
  return (
    <div className="font-medium">
      <p className="mb-1">{label}</p>
      <label className="group relative block cursor-pointer overflow-hidden rounded-lg border border-dashed border-ink/20 focus-within:border-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src && <img src={src} alt="" className="h-36 w-full object-cover" />}
        <span className="flex items-center justify-center gap-2 py-3 text-ink/60 group-hover:text-brand">
          <ImageUp className="size-4" />{src ? 'Change photo' : 'Upload photo'}
        </span>
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
      </label>
      <p role="status" className="text-xs font-normal text-ink/60">{status}</p>
    </div>
  )
}

import { ImageUp } from 'lucide-react'

export function ImageDrop({
  label,
  src,
  status,
  onFile,
}: {
  label: string
  src: string
  status: string
  onFile: (file: File) => void
}) {
  return (
    <div className="font-medium">
      <p className="mb-1">{label}</p>

      <label className="group relative block cursor-pointer overflow-hidden rounded-lg border border-dashed border-ink/20 focus-within:border-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src && (
          <img
            src={src}
            alt=""
            className="h-36 w-full object-cover"
          />
        )}

        <span className="flex items-center justify-center gap-2 py-3 text-ink/60 group-hover:text-brand">
          <ImageUp className="size-4" />
          {src ? 'Change photo' : 'Upload photo'}
        </span>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onFile(file)
            e.target.value = ''
          }}
        />
      </label>

      <p className="mt-1 text-xs font-normal text-ink/60">
        JPG, PNG or WebP. Maximum 3 MB. Images are automatically compressed before upload.
      </p>

      <p role="status" className="text-xs font-normal text-ink/60">
        {status}
      </p>
    </div>
  )
}



import { browserClient } from '@/lib/supabase/client'

// Shrinks the photo in the browser, then sends it straight to Supabase Storage
export async function upload(file: File) {
  const img = await createImageBitmap(file)
  // PNG and WebP may be transparent (logos), so they stay transparent
  const type = /png|webp/.test(file.type) ? 'image/webp' : 'image/jpeg'
  const scale = Math.min(1, 1800 / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error('Could not read photo'))), type, 0.82))
  const bucket = browserClient().storage.from('gallery')
  const path = `${crypto.randomUUID()}.${blob.type.split('/')[1]}`
  const { error } = await bucket.upload(path, blob, { contentType: blob.type })
  if (error) throw error
  const r = canvas.width / canvas.height
  const ratio = r > 1.15 ? 'aspect-[4/3]' : r < 0.85 ? 'aspect-[4/5]' : 'aspect-square'
  return { url: bucket.getPublicUrl(path).data.publicUrl, ratio }
}

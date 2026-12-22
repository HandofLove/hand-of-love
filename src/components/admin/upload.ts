const MAX_COMPRESSED_SIZE = 1024 * 1024 // 1 MB
import { browserClient } from '@/lib/supabase/client'

const MAX_ORIGINAL_SIZE = 3 * 1024 * 1024
const MAX_DIMENSION = 1400

export async function upload(file: File) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please upload a JPG, PNG or WebP image.')
  }

  if (file.size > MAX_ORIGINAL_SIZE) {
    throw new Error('Image must not exceed 3 MB.')
  }

  let img: ImageBitmap

  try {
    img = await createImageBitmap(file)
  } catch {
    throw new Error('Could not read this image. Please try another file.')
  }

  try {
    const scale = Math.min(
      1,
      MAX_DIMENSION / Math.max(img.width, img.height)
    )

    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.width * scale)
    canvas.height = Math.round(img.height * scale)

    const context = canvas.getContext('2d')

    if (!context) {
      throw new Error('Could not process image.')
    }

    context.drawImage(img, 0, 0, canvas.width, canvas.height)

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) =>
          result
            ? resolve(result)
            : reject(new Error('Could not compress image.')),
        'image/jpeg',
        0.82
      )
      if (blob.size > MAX_COMPRESSED_SIZE) {
  throw new Error(
    'This image is larger than 1 MB after compression. Please choose a smaller image.'
  )
}
    })

    const bucket = browserClient().storage.from('gallery')
    const path = `${crypto.randomUUID()}.jpg`

    const { error } = await bucket.upload(path, blob, {
      contentType: 'image/jpeg',
      cacheControl: '31536000',
      upsert: false,
    })

    if (error) throw error

    const ratio = canvas.width / canvas.height

    return {
      url: bucket.getPublicUrl(path).data.publicUrl,
      ratio:
        ratio > 1.15
          ? 'aspect-[4/3]'
          : ratio < 0.85
            ? 'aspect-[4/5]'
            : 'aspect-square',
    }
  } finally {
    img.close()
  }
}

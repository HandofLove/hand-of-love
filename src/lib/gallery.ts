import { cacheLife, cacheTag } from 'next/cache'
import { photo } from '@/lib/photos'
import { publicClient } from '@/lib/supabase/public'

export type GalleryItem = { id: string; caption: string; year: string; ratio: string; src: string }

export const starterGallery: GalleryItem[] = [
  { id: '1', caption: 'Weekly meal outreach, Yaba', year: '2020', ratio: 'aspect-[4/5]', src: photo('gallery-1') },
  { id: '2', caption: 'Packing meals', year: '2020', ratio: 'aspect-square', src: photo('gallery-2') },
  { id: '3', caption: 'Abule-Ijesha', year: '2020', ratio: 'aspect-[4/3]', src: photo('gallery-3') },
  { id: '4', caption: 'Ikeja outreach', year: '2024', ratio: 'aspect-[3/4]', src: photo('gallery-4') },
  { id: '5', caption: 'With our supporters', year: '2024', ratio: 'aspect-[4/3]', src: photo('gallery-5') },
  { id: '6', caption: 'Oladipo Bateye', year: '2024', ratio: 'aspect-[4/5]', src: photo('gallery-6') },
]

export async function getGallery(): Promise<GalleryItem[]> {
  'use cache'
  cacheTag('content')
  cacheLife('hours')
  const db = publicClient()
  if (!db) return starterGallery
  const { data, error } = await db.from('gallery_images').select('*').order('sort_order', { ascending: false })
  if (error) throw new Error(error.message)
  return data.map((r) => ({ id: r.id, src: r.url, caption: r.caption ?? '', year: r.year ?? '', ratio: r.ratio }))
}

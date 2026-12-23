'use server'

import { refresh, updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { defaults } from '@/lib/content'
import { starterGallery } from '@/lib/gallery'
import { starter } from '@/lib/initiatives'
import { requireAdmin } from '@/lib/supabase/server'

const check = ({ error }: { error: { message: string } | null }) => {
  if (error) throw new Error(error.message)
}

export async function saveInitiative(id: string | null, _: string, form: FormData) {
  const db = await requireAdmin()
  const text = (k: string) => String(form.get(k) ?? '').trim()
  const slug = (text('slug') || text('title')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  if (!slug) return 'Add a title.'
  const row = {
    slug,
    title: text('title'),
    year: text('year'),
    area: text('area'),
    summary: text('summary'),
    cover_image: text('cover_image') || null,
    body: JSON.parse(text('body')),
    photos: JSON.parse(text('photos') || '[]'),
    facts: text('facts').split('\n').filter((l) => l.includes(':')).map((l) => {
      const [label, ...rest] = l.split(':')
      return { label: label.trim(), value: rest.join(':').trim() }
    }),
    published: form.has('published'),
  }
  const { error } = id ? await db.from('initiatives').update(row).eq('id', id) : await db.from('initiatives').insert(row)
  if (error) return error.code === '23505' ? 'That web address is already used.' : error.message
  updateTag('content')
  redirect('/admin/initiatives')
}

export async function deleteInitiative(id: string) {
  const db = await requireAdmin()
  check(await db.from('initiatives').delete().eq('id', id))
  updateTag('content')
  redirect('/admin/initiatives')
}

export async function importStarter() {
  const db = await requireAdmin()
  check(await db.from('initiatives').upsert(
    starter.map(({ image, ...i }, n) => ({ ...i, cover_image: image, published: true, created_at: new Date(Date.UTC(2020, 0, n + 1)).toISOString() })),
    { onConflict: 'slug', ignoreDuplicates: true },
  ))
  const { count } = await db.from('gallery_images').select('id', { count: 'exact', head: true })
  if (!count) check(await db.from('gallery_images').insert(starterGallery.map(({ src, caption, year, ratio }, n) => ({ url: src, caption, year, ratio, sort_order: 6 - n }))))
  updateTag('content')
}

export async function addPhoto(photo: { url: string; caption: string; year: string; ratio: string }) {
  const db = await requireAdmin()
  check(await db.from('gallery_images').insert({ ...photo, sort_order: Math.floor(Date.now() / 1000) }))
  updateTag('content')
}

export async function deletePhoto(id: string, url: string) {
  const db = await requireAdmin()
  check(await db.from('gallery_images').delete().eq('id', id))
  const path = url.split('/public/gallery/')[1]
  if (path) await db.storage.from('gallery').remove([path])
  updateTag('content')
}

export async function savePage(key: string, data: object) {
  const db = await requireAdmin()
  if (!(key in defaults)) return 'Unknown page'
  const { error } = await db.from('pages').upsert({ key, data: JSON.parse(JSON.stringify(data, (_, v) => (Array.isArray(v) ? v.filter((x) => x !== '') : v))) })
  if (error) return error.message
  updateTag('content')
  return 'Saved'
}

export async function deleteResponse(id: string) {
  const db = await requireAdmin()
  check(await db.from('form_responses').delete().eq('id', id))
  refresh()
}

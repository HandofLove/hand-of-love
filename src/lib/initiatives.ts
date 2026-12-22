import type { JSONContent } from '@tiptap/react'
import { cacheLife, cacheTag } from 'next/cache'
import { photo } from '@/lib/photos'
import { publicClient } from '@/lib/supabase/public'

export type Initiative = {
  photos?: string[]
  slug: string
  title: string
  year: string
  area: string
  image: string
  summary: string
  facts: { label: string; value: string }[]
  body: JSONContent
}

const doc = (paragraphs: string[]): JSONContent => ({
  type: 'doc',
  content: paragraphs.map((text) => ({ type: 'paragraph', content: [{ type: 'text', text }] })),
})

export const starter = [
  {
    slug: 'weekly-meal-outreach',
    image: photo('initiative-weekly'),
    title: 'Weekly meal outreach',
    year: '2020',
    area: 'Yaba and Abule-Ijesha',
    summary: '150 meal packs a week for daily wage earners the lockdown palliatives missed.',
    facts: [
      { label: 'Where', value: 'Yaba and Abule-Ijesha' },
      { label: 'Since', value: '2020' },
      { label: 'Each pack', value: 'A plate of rice, a seasonal fruit and drinking water' },
      { label: 'For', value: 'Daily wage earners' },
    ],
    body: doc([
      'Hand of Love began in the COVID-19 lockdown, when food insecurity was climbing and many daily wage earners were left out of mainstream palliative distributions.',
      'Every week we gave out 150 meal packs. Each held a plate of rice, a seasonal fruit and drinking water, and went to people who needed a meal that day.',
      'What started as a simple desire to meet an immediate need became a commitment to keep showing up for the same communities.',
    ]),
  },
  {
    slug: 'ikeja-outreach',
    image: photo('initiative-ikeja'),
    title: 'Ikeja outreach',
    year: '2024',
    area: 'Ikeja, around Oladipo Bateye',
    summary: 'Back with more structure, a focus on sustainability and a wider circle of partners.',
    facts: [
      { label: 'Where', value: 'Ikeja environs, around Oladipo Bateye' },
      { label: 'Since', value: '2024' },
      { label: 'With', value: 'Choco’s Bistro, individual patrons and other supporters' },
      { label: 'Focus', value: 'Organisation and sustainability' },
    ],
    body: doc([
      'After a brief pause, Hand of Love returned in 2024 with renewed vigour, better organisation and a stronger focus on sustainability.',
      'Working with Choco’s Bistro, individual patrons and other supporters, the outreach grew into the Ikeja environs, particularly around Oladipo Bateye.',
    ]),
  },
  {
    slug: 'the-becoming',
    image: photo('initiative-becoming'),
    title: 'The Becoming',
    year: 'Now',
    area: 'Lagos',
    summary: 'From periodic food distribution to a movement of compassion and collaboration.',
    facts: [
      { label: 'What', value: 'The next stage of Hand of Love' },
      { label: 'Guided by', value: '100x, not 100%' },
      { label: 'Built on', value: 'Compassion, collaboration and lasting community impact' },
    ],
    body: doc([
      'The Becoming is the next stage of Hand of Love: a move from periodic food distribution to a growing movement of compassion, collaboration and lasting community impact.',
      'It follows our philosophy, 100x, not 100%. Giving should go beyond the immediate need. It should multiply hope, restore dignity and inspire a culture of generosity.',
    ]),
  },
]

export async function getInitiatives(): Promise<Initiative[]> {
  'use cache'
  cacheTag('content')
  cacheLife('hours')
  const db = publicClient()
  if (!db) return starter
  const { data, error } = await db.from('initiatives').select('*').eq('published', true).order('created_at')
  if (error) throw new Error(error.message)
  return data.map((r) => ({
    slug: r.slug,
    title: r.title,
    year: r.year ?? '',
    area: r.area ?? '',
    summary: r.summary ?? '',
    facts: r.facts ?? [],
    body: r.body ?? doc([]),
    photos: r.photos ?? [],
    image: r.cover_image || photo('initiative-weekly'),
  }))
}

export const getInitiative = async (slug: string) => (await getInitiatives()).find((i) => i.slug === slug) ?? null

'use server'

import { getContent } from '@/lib/content'
import { publicClient } from '@/lib/supabase/public'

export async function sendResponse(form: 'volunteer' | 'partner', _: { sent: boolean; error: string }, data: FormData) {
  const fail = (error: string) => ({ sent: false, error })
  if (form !== 'volunteer' && form !== 'partner') return fail('Unknown form.')
  if (data.get('website')) return { sent: true, error: '' } // hidden field that only bots fill in
  const { questions } = await getContent(form)
  const answers = questions.map((q, i) => ({ question: q.question, answer: String(data.get(`q${i}`) ?? '').trim().slice(0, 3000) }))
  if (questions.some((q, i) => q.required === 'Yes' && !answers[i].answer)) return fail('Please answer the required questions.')
  const db = publicClient()
  const result = db && (await db.from('form_responses').insert({ form, answers }))
  if (!result || result.error) return fail('We could not send this. Please email us instead.')
  return { sent: true, error: '' }
}

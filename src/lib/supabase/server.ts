import 'server-only'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'

export async function requireAdmin() {
  await connection() // Supabase reads the clock, so only run this for a real request
  const store = await cookies()
  const db = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options))
        } catch {} // pages cannot set cookies; proxy.ts refreshes them
      },
    },
  })
  const { data } = await db.auth.getUser()
  if (!data.user) redirect('/admin/login')
  const { data: profile } = await db.from('profiles').select('role').eq('id', data.user.id).single()
  if (profile?.role !== 'admin') redirect('/admin/login?denied=1')
  return db
}

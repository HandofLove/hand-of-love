import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AdminNav } from '@/components/admin/AdminNav'

export const metadata: Metadata = { title: 'Admin', robots: { index: false } }

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <div className="admin min-h-screen w-full bg-[#f7f8fa] md:flex">
      <Suspense>
        <AdminNav />
      </Suspense>
      <div className="min-w-0 flex-1 px-6 py-6 md:px-10">
        <Suspense fallback={<p>Loading…</p>}>{children}</Suspense>
      </div>
    </div>
  )
}

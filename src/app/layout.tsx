import type { Metadata } from 'next'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/geist'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { site } from '@/lib/site'
import { Suspense } from 'react'
import { HideOnAdmin } from '@/components/layout/HideOnAdmin'

export const metadata: Metadata = {
  title: { default: `${site.name} | 100x, Not 100%`, template: `%s | ${site.name}` },
  description: site.description,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Suspense>
  <HideOnAdmin><Header /></HideOnAdmin>
</Suspense>
        <main className="flex-1">{children}</main>
      <Suspense>
  <HideOnAdmin><Footer /></HideOnAdmin>
</Suspense>
      </body>
    </html>
  )
}

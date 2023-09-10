'use client'

// import type { Metadata } from 'next'

import Link from 'next/link'

import { MainLayout } from '@/components/layouts'

// export const metadata: Metadata = {
//   title: 'Not Found'
// }

export default function NotFound() {
  return (
    <MainLayout>
      <h1 className="text-4xl md:text-6xl">It&apos;s seems like you lost</h1>
      <Link href="/">Back to home</Link>
    </MainLayout>
  )
}

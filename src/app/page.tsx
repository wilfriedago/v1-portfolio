'use client'

import { Footer, Header } from '@/components'
import { MainLayout } from '@/components/layouts'

export default function HomePage() {
  return (
    <MainLayout>
      <div className="lg:flex lg:justify-between lg:gap-4">
        <Header />
        <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
          <Footer />
        </main>
      </div>
    </MainLayout>
  )
}

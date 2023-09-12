'use client'

import { allPages } from 'contentlayer/generated'

import { Footer, Header, Mdx } from '@/components'

export default function HomePage() {
  const about = allPages.find(page => page.slug === 'about')

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">
        <Header />
        <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
          <Mdx code={about?.body.code} />
          <Footer />
        </main>
      </div>
    </div>
  )
}

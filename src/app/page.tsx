'use client'

import { Footer, Header, RadialCursor } from '@/components'
import { useMousePosition } from '@/hooks'

export default function HomePage() {
  const { mousePosition, handleMouseMove } = useMousePosition()

  return (
    <div onMouseMove={handleMouseMove} className="h-full w-full">
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <RadialCursor position={mousePosition} />
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Header />
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            <Footer />
          </main>
        </div>
      </div>
    </div>
  )
}

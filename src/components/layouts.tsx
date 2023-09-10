'use client'

import type { FC, PropsWithChildren } from 'react'

import { Particles, RadialCursor } from '@/components'
import { useMousePosition } from '@/hooks'

export const MainLayout: FC<PropsWithChildren> = ({ children }) => {
  const { mousePosition, handleMouseMove } = useMousePosition()

  return (
    <div
      onMouseMove={handleMouseMove}
      className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0"
    >
      <RadialCursor position={mousePosition} />
      <Particles quantity={120} />
      {children}
    </div>
  )
}

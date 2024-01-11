'use client'

import { ThemeProvider } from 'next-themes'

import { Cursor, Particles } from '@/components'
import { ActiveSectionProvider } from '@/contexts'

export default function RootTemplate({ children }: React.PropsWithChildren) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" storageKey="theme" enableSystem>
      <ActiveSectionProvider>{children}</ActiveSectionProvider>
      <Cursor />
      <Particles />
    </ThemeProvider>
  )
}

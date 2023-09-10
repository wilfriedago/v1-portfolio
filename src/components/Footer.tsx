import { allPages } from 'contentlayer/generated'

import { Mdx } from '@/components/Mdx'

export const Footer = () => {
  const footer = allPages.find(page => page.slug === 'footer')

  return (
    <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
      <Mdx code={footer?.body.code} />
    </footer>
  )
}

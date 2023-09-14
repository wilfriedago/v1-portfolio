import { allPages } from 'contentlayer/generated'

import { Mdx } from '@/components/Mdx'

export const Footer = () => {
  const footer = allPages.find(page => page.slug === 'footer')

  return (
    <footer className="pb-16 text-sm sm:pb-0">
      <Mdx code={footer?.body.code} />
    </footer>
  )
}

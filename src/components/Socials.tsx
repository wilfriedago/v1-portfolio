import Link from 'next/link'

import { type SVG } from '@/components/icons'

export type SocialLink = {
  icon: SVG
  href: string
  label: string
}

export const Socials: React.FC<{ links: SocialLink[] }> = ({ links }) => {
  return (
    <ul className="mt-8 flex items-center" aria-label="Social media links">
      {links.map(link => (
        <li key={link.label} className="mr-5 text-xs">
          <Link
            className="block transition-colors duration-300 ease-in-out hover:text-slate-200"
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="sr-only">{link.label}</span>
            <link.icon />
          </Link>
        </li>
      ))}
    </ul>
  )
}

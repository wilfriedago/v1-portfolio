import Link from 'next/link'

import { type SVG } from '@/components/icons'

export type SocialLink = {
  Icon: SVG
  href: string
  label: string
}

export const Socials: React.FC<{ links: SocialLink[] }> = ({ links }) => {
  return (
    <ul className="mt-8 flex items-center" aria-label="Social media links">
      {links.map(({ href, Icon, label }) => (
        <li key={label} className="mr-5 text-xs">
          <Link
            className="block text-slate-700 transition-colors duration-300 ease-in-out hover:text-slate-900 dark:text-slate-400 hover:dark:text-slate-200"
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="sr-only">{label}</span>
            <Icon />
          </Link>
        </li>
      ))}
    </ul>
  )
}

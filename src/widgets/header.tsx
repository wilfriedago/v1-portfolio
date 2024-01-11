'use client'

import Link from 'next/link'

import { Socials } from '@/components'
import { useActiveSection } from '@/contexts'
import { AppConstants } from '@/shared/constants'
import { cn } from '@/utils/helpers'

const { author, portfolio } = AppConstants

export type NavLink = {
  heading: string
  label: string
  href: string
}

export const Nav: React.FC<{ links: NavLink[] }> = ({ links }) => {
  const { activeSection } = useActiveSection()

  const navLinks = links.map(link => ({ ...link, isActive: activeSection === link.href }))

  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-16 w-max">
        {navLinks.map(({ heading, href, label, isActive }) => (
          <li key={label}>
            <Link href={href} aria-label={label} className="group flex items-center py-3">
              <span
                className={cn(
                  'mr-4 h-0.5 w-8 bg-slate-500 transition-all group-hover:w-16 group-hover:bg-slate-900 group-focus-visible:w-16 group-focus-visible:bg-slate-200 group-hover:dark:bg-slate-200',
                  isActive && 'w-16 bg-slate-900 dark:bg-slate-200'
                )}
              />
              <span
                className={cn(
                  'text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-900 group-focus-visible:text-slate-200 group-hover:dark:text-slate-200',
                  isActive && 'text-slate-900 dark:text-slate-200'
                )}
              >
                {heading}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

type HeaderProps = React.ComponentPropsWithRef<'header'>

export const Header: React.FC<HeaderProps> = props => {
  return (
    <header {...props}>
      <div>
        <h1 className="text-4xl font-bold leading-none tracking-tight text-slate-950 sm:text-5xl dark:text-slate-200">
          <Link href="/">{author.name}</Link>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-900 sm:text-xl dark:text-slate-200">
          {author.title}
        </h2>
        <p className="mt-4 max-w-md leading-normal">{author.description}</p>
        <Nav links={portfolio.navLinks} />
      </div>
      <Socials links={author.socialLinks} />
    </header>
  )
}

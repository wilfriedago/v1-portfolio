import Link from 'next/link'

import { AppConstants } from '@/shared/constants'

import { Nav } from './Nav'
import { Socials } from './Socials'

const { author, portfolio } = AppConstants

export const Header = () => {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
          <Link href="/">{author.name}</Link>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">{author.title}</h2>
        <p className="mt-4 max-w-md leading-normal">{author.description}</p>
        <Nav links={portfolio.navLinks} />
      </div>
      <Socials links={author.socialLinks} />
    </header>
  )
}

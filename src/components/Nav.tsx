import Link from 'next/link'

export type NavLink = {
  heading: string
  label: string
  href: string
}

export const Nav: React.FC<{ links: NavLink[] }> = ({ links }) => {
  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-16 w-max">
        {links.map(link => (
          <li key={link.heading}>
            <Link className="group flex items-center py-3" href={link.href} aria-label={link.label}>
              <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                {link.heading}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

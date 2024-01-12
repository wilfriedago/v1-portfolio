'use client';

import Link from 'next/link';

import { type SVG } from '@/components/icons';
import { useActiveSection } from '@/providers';
import { AppConstants } from '@/shared/constants';
import { cn } from '@/utils/helpers';

const { author, portfolio } = AppConstants;

type SocialLink = {
  Icon: SVG;
  href: string;
  label: string;
};

export const Socials: React.FC<{ links: SocialLink[] }> = ({ links }) => {
  return (
    <ul className="mt-8 flex items-center" aria-label="Social media links">
      {links.map(({ href, Icon, label }) => (
        <li key={label} className="mr-5 text-xs">
          <Link
            className="block text-slate-700 transition-colors duration-300 ease-in-out hocus:text-slate-900 dark:text-slate-400 hocus:dark:text-slate-200"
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
  );
};

type NavLink = {
  heading: string;
  label: string;
  href: string;
};

export const Nav: React.FC<{ links: NavLink[] }> = ({ links }) => {
  const { activeSection } = useActiveSection();

  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-16 w-max">
        {links.map(({ heading, href, label }) => (
          <li key={label}>
            <Link href={href} aria-label={label} className="group flex items-center py-3">
              <span
                className={cn(
                  'mr-4 h-[1px] w-8 bg-slate-500 transition-all group-hocus:w-16 group-hocus:bg-slate-900 group-focus-visible:w-16 group-hocus:h-0.5 group-focus-visible:bg-slate-200 group-hocus:dark:bg-slate-200',
                  activeSection === href && 'w-16 bg-slate-900 dark:bg-slate-200 h-0.5'
                )}
              />
              <span
                className={cn(
                  'text-xs font-bold uppercase tracking-widest text-slate-500 group-hocus:text-slate-900 group-focus-visible:text-slate-200 group-hocus:dark:text-slate-200',
                  activeSection === href && 'text-slate-900 dark:text-slate-200'
                )}
              >
                {heading}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

type HeaderProps = React.ComponentPropsWithRef<'header'>;

export const Header: React.FC<HeaderProps> = (props) => {
  return (
    <header {...props}>
      <div>
        <h1 className="text-4xl font-bold leading-none tracking-tight text-slate-950 dark:text-slate-200 sm:text-5xl">
          {author.name}
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-900 dark:text-slate-200 sm:text-xl">
          {author.title}
        </h2>
        <p className="mt-4 max-w-md leading-normal">{author.description}</p>
        <Nav links={portfolio.navLinks} />
      </div>
      <Socials links={author.socialLinks} />
    </header>
  );
};

import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '@/components/icons'

export const AppConstants = {
  author: {
    name: 'Wilfried AGO',
    link: 'wilfriedago.me',
    email: 'wilfriedago@pm.me',
    title: 'Freelance Full-Stack Web Developer',
    description: 'I builds accessible, inclusive products and digital experiences for the web.',
    socials: {},
    socialLinks: [
      {
        label: 'GitHub',
        icon: GithubIcon,
        href: 'https://github.com/wilfriedago'
      },
      {
        label: 'Instagram',
        icon: InstagramIcon,
        href: 'https://instagram.com/wilfriedago_'
      },
      {
        label: 'LinkedIn',
        icon: LinkedinIcon,
        href: 'https://www.linkedin.com/in/wilfriedago'
      },
      {
        label: 'Twitter',
        icon: TwitterIcon,
        href: 'https://twitter.com/wilfriedago_'
      }
    ]
  },
  portfolio: {
    navLinks: [
      {
        heading: 'About',
        label: 'About me',
        href: '#about'
      },
      {
        heading: 'Experiences',
        label: 'Work experiences',
        href: '#experiences'
      },
      {
        href: '#projects',
        heading: 'Projects',
        label: 'Projects i worked on'
      },
      {
        href: '#contact',
        heading: 'Contact',
        label: 'Get in touch with me'
      }
    ]
  },
  blog: {},
  projects: [
    {
      date: new Date('2022-08-08'),
      slug: 'pratt',
      title: 'Pratt',
      madeAt: 'Upstatement',
      builtWith: ['WordPress', 'Timber', 'WordPress Multisite', 'Gutenberg', 'JavaScript'],
      links: [{ title: 'pratt.edu', url: 'https://www.pratt.edu/' }]
    }
  ]
}

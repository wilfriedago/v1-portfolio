import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '@/components/icons';

export const Pages = {
  HOME: '/',
  PROJECTS: '/projects',
  BLOG: '/blog'
} as const;

export const AppConstants = {
  author: {
    name: 'Wilfried AGO',
    link: 'https://wilfriedago.dev',
    email: 'wilfriedago@pm.me',
    title: 'Full Stack Software Engineer',
    description: 'I builds accessible, inclusive products and digital experiences for the web.',
    socialLinks: [
      {
        label: 'GitHub',
        Icon: GithubIcon,
        href: 'https://github.com/wilfriedago'
      },
      {
        label: 'Instagram',
        Icon: InstagramIcon,
        href: 'https://instagram.com/wilfriedago_'
      },
      {
        label: 'LinkedIn',
        Icon: LinkedinIcon,
        href: 'https://www.linkedin.com/in/wilfriedago'
      },
      {
        label: 'Twitter',
        Icon: TwitterIcon,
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
      // {
      //   heading: 'Experiences',
      //   label: 'Work experiences',
      //   href: '#experiences'
      // },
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
};

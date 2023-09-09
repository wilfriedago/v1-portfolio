import { Github, Instagram, Linkedin, Twitter } from 'lucide-react'

export const AppConstants = {
  website: {
    navLinks: [
      {
        href: '#about',
        heading: 'About',
        label: 'About me'
      },
      {
        href: '#experiences',
        heading: 'Experiences',
        label: 'Work experiences'
      },
      {
        href: '#projects',
        label: 'Projects'
      },
      {
        href: '#posts',
        label: 'Posts'
      }
    ]
  },
  author: {
    name: 'Wilfried AGO',
    title: 'Freelance Fullstack Software Engineer',
    description: 'I build accessible, inclusive products and digital experiences for the web.',
    socialLinks: [
      {
        label: 'GitHub',
        icon: Github,
        href: 'https://github.com/wilfriedago'
      },
      {
        label: 'Instagram',
        icon: Instagram,
        href: 'https://instagram.com/wilfriedago_'
      },
      {
        label: 'LinkedIn',
        icon: Linkedin,
        href: 'https://www.linkedin.com/in/wilfriedago'
      },
      {
        label: 'Twitter',
        icon: Twitter,
        href: 'https://twitter.com/wilfriedago_'
      }
    ]
  },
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

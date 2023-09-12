import '@/styles/tailwind.scss'

import { type Metadata } from 'next'
import { Inter } from 'next/font/google'

import { Particles } from '@/components'
import { ThemeProvider } from '@/contexts'
import { AppConfig } from '@/shared/configs'

export const metadata: Metadata = {
  title: {
    default: 'Wilfried AGO',
    template: '%s | wilfriedago.me'
  },
  metadataBase: new URL('http://localhost:3000'),
  applicationName: 'Wilfried AGO Web portfolio',
  colorScheme: 'dark light',
  keywords: ['portfolio', 'web developer', 'blog'],
  authors: [
    {
      name: ''
    }
  ],
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' }
  ],
  description:
    'Wilfried AGO is a software engineer who builds accessible, inclusive products and digital experiences for the web.',
  twitter: {
    title: 'Wilfried AGO',
    card: 'summary_large_image',
    creator: 'Wilfried AGO',
    creatorId: 'wilfriedago_',
    description:
      'Wilfried AGO is a software engineer who builds accessible, inclusive products and digital experiences for the web.'
  },
  openGraph: {
    title: 'Wilfried AGO',
    description:
      'Wilfried AGO is a software engineer who builds accessible, inclusive products and digital experiences for the web.',
    url: 'https://wilfriedago.me',
    siteName: 'wilfriedago.me',
    images: [
      {
        url: 'https://wilfriedago.me/og.png',
        width: 1920,
        height: 1080
      }
    ],
    locale: 'en_US',
    alternateLocale: 'fr_FR',
    type: 'website'
  },
  viewport: {
    viewportFit: 'auto'
  },
  manifest: new URL('http://localhost:3000/site.webmanifest'),
  creator: 'Wilfried AGO',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-video-preview': -1,
      'max-image-preview': 'large'
    }
  },
  icons: [
    {
      rel: 'apple-touch-icon',
      url: '/apple-touch-icon.png'
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      url: '/favicon-32x32.png'
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      url: '/favicon-16x16.png'
    },
    {
      rel: 'icon',
      url: '/favicon.ico'
    }
  ]
}

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang={AppConfig.locale} className={inter.variable} suppressHydrationWarning>
      <body className="bg-yellow-50 leading-relaxed text-gray-900 antialiased selection:bg-teal-300 selection:text-teal-900 dark:bg-slate-900 dark:text-slate-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Particles />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

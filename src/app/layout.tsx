import '@/styles/tailwind.css'

import { type Metadata } from 'next'
import { Inter } from 'next/font/google'
import { type PropsWithChildren } from 'react'

import { AppConfig } from '@/shared/configs'
import { cn } from '@/utils/helpers'

export const metadata: Metadata = {
  title: {
    default: 'Wilfried AGO',
    template: '%s | wilfriedago.me'
  },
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
    locale: 'en-US',
    type: 'website'
  },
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

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang={AppConfig.locale} className={cn(inter.className, 'scroll-smooth')}>
      <body className="bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900">
        {children}
      </body>
    </html>
  )
}

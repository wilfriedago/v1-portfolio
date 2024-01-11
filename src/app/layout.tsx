import '@/styles/tailwind.scss';

import { type Metadata } from 'next';

import { AppConfig } from '@/shared/config';
import { AppConstants } from '@/shared/constants';
import { inter } from '@/styles/fonts';
import { cn } from '@/utils/helpers';

const { author } = AppConstants;

export const metadata = {
  description: author.description,
  abstract: author.description,
  applicationName: 'Wilfried AGO Web portfolio',
  authors: [
    {
      name: author.name,
      url: author.link
    }
  ],
  creator: author.name,
  generator: 'Next.js',
  icons: [
    {
      rel: 'apple-touch-icon',
      url: '/apple-touch-icon.png'
    },
    {
      rel: 'icon',
      sizes: '32x32',
      type: 'image/png',
      url: '/favicon-32x32.png'
    },
    {
      rel: 'icon',
      sizes: '16x16',
      type: 'image/png',
      url: '/favicon-16x16.png'
    },
    {
      rel: 'icon',
      url: '/favicon.ico'
    }
  ],
  keywords: ['portfolio', 'web developer', 'blog'],
  manifest: '/site.webmanifest',
  metadataBase: new URL('https://localhost:3000'),
  openGraph: {
    description: author.description,
    images: [
      {
        height: 1080,
        url: '/og.png',
        width: 1920
      }
    ],
    locale: 'en_US',
    siteName: 'wilfriedago.me',
    title: 'Wilfried AGO',
    type: 'website',
    url: 'https://wilfriedago.me'
  },
  publisher: author.name,
  robots: {
    follow: true,
    googleBot: {
      follow: true,
      index: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    },
    index: true
  },
  title: {
    default: author.name,
    template: `%s | ${author.name}`
  },
  twitter: {
    title: author.name,
    creator: author.name,
    description: author.description,
    card: 'summary_large_image',
    creatorId: 'wilfriedago_'
  }
} satisfies Metadata;

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang={AppConfig.locale} className={cn(inter.variable, 'scroll-smooth')} suppressHydrationWarning>
      <body className="bg-slate-900 font-sans text-base font-normal leading-relaxed text-gray-900 antialiased selection:bg-teal-300 selection:text-teal-900 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
          {children}
        </div>
      </body>
    </html>
  );
}

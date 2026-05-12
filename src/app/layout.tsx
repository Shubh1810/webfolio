import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Oswald } from 'next/font/google'
import Sidebar from '@/components/header'
import BackgroundMorph from '@/components/BackgroundMorph'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
  weight: ['200', '300', '400', '700'],
  preload: true,
})

export const metadata: Metadata = {
  title: 'Shubh Sheth | AI Engineer',
  description: 'AI engineer monetizing autonomous agents into enterprise revenue.',
  authors: [{ name: 'Shubh Sheth' }],
  creator: 'Shubh Sheth',
  metadataBase: new URL('https://shubhsheth.info'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shubhsheth.info',
    title: 'Shubh Sheth | AI Engineer',
    description: 'AI engineer monetizing autonomous agents into enterprise revenue.',
    siteName: 'Shubh Sheth',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1a1814" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body
        className="antialiased"
        style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
      >
        <BackgroundMorph />
        <Sidebar />
        <div className="main-content">
          {children}
        </div>
      </body>
    </html>
  )
}

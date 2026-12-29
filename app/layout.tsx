import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Toyanshee Singh — The Orange Archive',
  description:
    'Portfolio of Toyanshee Singh — Computer Science undergraduate at Banasthali Vidyapith, AI/ML enthusiast, software developer, writer of The Learning Loop and part of the INSPIVIA team.',
  generator: 'v0.app',
  keywords: ['Toyanshee Singh', 'portfolio', 'AI/ML', 'software developer', 'Banasthali Vidyapith', 'The Learning Loop', 'INSPIVIA'],
  openGraph: {
    title: 'Toyanshee Singh — The Orange Archive',
    description: 'Building ideas. Solving problems. Exploring intelligence.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#e8692c',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plexMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

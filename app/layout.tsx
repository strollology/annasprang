import type { Metadata } from 'next'
import './globals.css'
import { getSettings } from '@/sanity/lib/client'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings().catch(() => null)

  return {
    title: 'Anna Sprang',
    description: settings?.metaDescription || 'Anna Sprang — all work and all play.',
    metadataBase: new URL('https://annasprang.com'),
    openGraph: {
      title: 'Anna Sprang',
      description: settings?.metaDescription || 'Anna Sprang — all work and all play.',
    },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}

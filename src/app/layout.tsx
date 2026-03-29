import type { Metadata } from 'next'
import './globals.css'
import { CustomCursor } from '@/components/CustomCursor'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Danil Deev — Product Designer',
  description:
    'Product designer specializing in fintech and crypto. Building financial products that move billions.',
  openGraph: {
    title: 'Danil Deev — Product Designer',
    description:
      'Product designer specializing in fintech and crypto. Building financial products that move billions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  )
}

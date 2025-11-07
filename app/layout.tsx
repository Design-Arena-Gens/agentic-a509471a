import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LUXÉ - Professional Cosmetics',
  description: 'Discover premium beauty products crafted for modern elegance',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

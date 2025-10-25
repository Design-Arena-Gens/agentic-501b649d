import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sweet Delights Cake Shop - Artisan Cakes & Desserts',
  description: 'Premium custom cakes, wedding cakes, birthday cakes, and cupcakes. Order online for delivery or pickup.',
  keywords: 'cakes, custom cakes, wedding cakes, birthday cakes, cupcakes, bakery',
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
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}

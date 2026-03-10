import './globals.css'
import type { Metadata } from 'next'
import { CartProvider } from '@/contexts/CartContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { OrderProvider } from '@/contexts/OrderContext'

export const metadata: Metadata = {
  title: 'eCENTtials - Essential Products Without Branding',
  description: 'Simple essentials for everyday life. No branding, no marketing fluff, just honest prices.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>
          <OrderProvider>
            <CartProvider>
              {children}
            </CartProvider>
          </OrderProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

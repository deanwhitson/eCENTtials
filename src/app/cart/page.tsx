'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartItem from '@/components/CartItem'
import OrderSummary from '@/components/OrderSummary'
import { useCart } from '@/contexts/CartContext'
import Link from 'next/link'

export default function CartPage() {
  const { cart } = useCart()

  return (
    <div className="min-h-screen bg-minimal-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-light text-minimal-black mb-8">
          Shopping Cart
        </h1>

        {cart.items.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-minimal-white border border-gray-200 p-8">
              <h2 className="text-xl font-medium text-minimal-black mb-4">
                Your cart is empty
              </h2>
              <p className="text-minimal-grey-medium mb-8">
                Looks like you haven't added any essentials yet.
              </p>
              <Link href="/products" className="btn-primary">
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <OrderSummary />
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

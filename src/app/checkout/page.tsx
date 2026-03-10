'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CheckoutForm from '@/components/CheckoutForm'
import CheckoutSummary from '@/components/CheckoutSummary'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import { useOrder } from '@/contexts/OrderContext'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import AuthGuard from '@/components/AuthGuard'

export default function CheckoutPage() {
  const { cart, clearCartItems } = useCart()
  const { user } = useAuth()
  const { createOrder } = useOrder()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (cart.items.length === 0) {
      router.push('/cart')
    }
  }, [cart.items.length, router])

  const handleCheckout = async (formData: any) => {
    if (!user) return

    setIsProcessing(true)

    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Create order
      const order = createOrder({
        userId: user.id,
        items: cart.items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          weight: item.weight,
          size: item.size
        })),
        shippingAddress: {
          name: formData.deliveryName,
          address: formData.address,
          phone: formData.phone
        },
        paymentMethod: formData.paymentMethod,
        subtotal: cart.subtotal,
        shipping: cart.shipping,
        total: cart.total
      })

      // Clear cart
      clearCartItems()

      // Redirect to confirmation
      router.push(`/checkout/confirmation?orderId=${order.id}`)
    } catch (error) {
      console.error('Checkout error:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  if (cart.items.length === 0) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-minimal-white">
          <Header />
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <h1 className="text-2xl font-medium text-minimal-black mb-4">
                Your cart is empty
              </h1>
              <button 
                onClick={() => router.push('/products')}
                className="btn-primary"
              >
                Continue Shopping
              </button>
            </div>
          </main>
          <Footer />
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-minimal-white">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-light text-minimal-black mb-8">
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div>
              <CheckoutForm 
                onSubmit={handleCheckout}
                isLoading={isProcessing}
              />
            </div>

            {/* Order Summary */}
            <div>
              <CheckoutSummary />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthGuard>
  )
}

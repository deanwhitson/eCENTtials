'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useOrder } from '@/contexts/OrderContext'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatPriceWithSymbol } from '@/lib/currency'

export default function ConfirmationPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const { getUserOrders } = useOrder()
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    if (orderId) {
      // In a real app, you'd fetch the order by ID
      // For now, we'll create a mock order
      const mockOrder = {
        id: orderId,
        status: 'pending',
        orderDate: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        total: 36.96,
        shippingAddress: {
          name: 'John Doe',
          address: '123 Main St, Apt 4B, New York, NY 10001',
          phone: '+1 (555) 123-4567'
        }
      }
      setOrder(mockOrder)
    }
  }, [orderId])

  if (!order) {
    return (
      <div className="min-h-screen bg-minimal-white">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <p className="text-minimal-grey-medium">Loading order details...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-minimal-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-light text-minimal-black mb-4">
            Order Confirmed
          </h1>
          <p className="text-minimal-grey-medium">
            Thank you for your order! We've received it and will begin processing shortly.
          </p>
        </div>

        <div className="bg-minimal-white border border-gray-200 p-8 mb-8">
          <h2 className="text-xl font-medium text-minimal-black mb-6">
            Order Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-medium text-minimal-black mb-4">
                Order Information
              </h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Order Number</dt>
                  <dd className="font-medium text-minimal-black">{order.id}</dd>
                </div>
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Order Date</dt>
                  <dd className="font-medium text-minimal-black">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Estimated Delivery</dt>
                  <dd className="font-medium text-minimal-black">
                    {new Date(order.estimatedDelivery).toLocaleDateString()}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Status</dt>
                  <dd className="font-medium text-minimal-black capitalize">
                    {order.status}
                  </dd>
                </div>
              </dl>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-minimal-black mb-4">
                Delivery Address
              </h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Name</dt>
                  <dd className="font-medium text-minimal-black">{order.shippingAddress.name}</dd>
                </div>
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Address</dt>
                  <dd className="font-medium text-minimal-black">{order.shippingAddress.address}</dd>
                </div>
                <div>
                  <dt className="text-sm text-minimal-grey-medium">Phone</dt>
                  <dd className="font-medium text-minimal-black">{order.shippingAddress.phone}</dd>
                </div>
              </dl>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-6 mt-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-minimal-black">Total Paid</span>
              <span className="text-lg font-medium text-minimal-black">{formatPriceWithSymbol(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link href="/account" className="btn-primary">
            View Order History
          </Link>
          <p className="text-sm text-minimal-grey-medium mt-4">
            You'll receive email updates about your order status.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

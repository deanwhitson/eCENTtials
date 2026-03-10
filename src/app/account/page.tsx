'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import OrderHistory from '@/components/OrderHistory'
import { useAuth } from '@/contexts/AuthContext'
import { useOrder } from '@/contexts/OrderContext'
import AuthGuard from '@/components/AuthGuard'

export default function AccountPage() {
  const { user } = useAuth()
  const { getUserOrders } = useOrder()
  
  const userOrders = user ? getUserOrders(user.id) : []

  return (
    <AuthGuard>
      <div className="min-h-screen bg-minimal-white">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-light text-minimal-black mb-4">
              My Account
            </h1>
            <p className="text-minimal-grey-medium">
              Manage your account and view your order history.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-1">
              <div className="bg-minimal-white border border-gray-200 p-6">
                <h2 className="text-xl font-medium text-minimal-black mb-6">
                  Profile Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-minimal-grey-medium">Name</label>
                    <p className="font-medium text-minimal-black">
                      {user?.firstName} {user?.lastName}
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm text-minimal-grey-medium">Email</label>
                    <p className="font-medium text-minimal-black">
                      {user?.email}
                    </p>
                  </div>
                  
                  {user?.phone && (
                    <div>
                      <label className="text-sm text-minimal-grey-medium">Phone</label>
                      <p className="font-medium text-minimal-black">
                        {user.phone}
                      </p>
                    </div>
                  )}
                </div>
                
                <button className="w-full btn-secondary mt-6">
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Order History */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-xl font-medium text-minimal-black mb-2">
                  Order History
                </h2>
                <p className="text-sm text-minimal-grey-medium">
                  View and track your recent orders.
                </p>
              </div>
              
              <OrderHistory orders={userOrders} />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthGuard>
  )
}

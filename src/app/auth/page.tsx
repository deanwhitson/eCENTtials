'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LoginForm from '@/components/LoginForm'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AuthPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/account')
    }
  }, [isAuthenticated, router])

  return (
    <div className="min-h-screen bg-minimal-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-minimal-black mb-4">
            Welcome to eCENTtials
          </h1>
          <p className="text-minimal-grey-medium">
            Sign in to access your account and continue shopping.
          </p>
        </div>
        
        <LoginForm />
      </main>
      <Footer />
    </div>
  )
}

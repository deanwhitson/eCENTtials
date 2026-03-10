'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import RegisterForm from '@/components/RegisterForm'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

export default function RegisterPage() {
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
            Join eCENTtials
          </h1>
          <p className="text-minimal-grey-medium">
            Create an account to start shopping for essential products.
          </p>
          <p className="text-minimal-grey-medium mt-4">
            Already have an account?{' '}
            <Link href="/auth" className="text-minimal-black hover:text-minimal-grey-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
        
        <RegisterForm />
      </main>
      <Footer />
    </div>
  )
}

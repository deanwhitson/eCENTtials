'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { getCartItemCount } = useCart()
  const cartItemCount = getCartItemCount()

  const navigation = [
    { name: 'Products', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-light text-gray-900">
              eCENTtials
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-6">
            {/* Cart */}
            <Link href="/cart" className="relative group">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-900 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-gray-900 text-white text-xs rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </div>
            </Link>

            {/* Account */}
            <div className="hidden md:block">
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link href="/account" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200">
                    Account
                  </Link>
                  <button
                    onClick={logout}
                    className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <Link href="/auth" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200">
                  Sign in
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100">
                {user ? (
                  <div className="flex flex-col space-y-4">
                    <Link href="/account" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200">
                      Account
                    </Link>
                    <button
                      onClick={logout}
                      className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200 text-left"
                    >
                      Sign out
                    </button>
                  </div>
                ) : (
                  <Link href="/auth" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors duration-200">
                    Sign in
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

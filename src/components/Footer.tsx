import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-minimal-grey border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-medium text-minimal-black mb-4">eCENTtials</h3>
            <p className="text-sm text-minimal-grey-medium mb-4">
              Quality household essentials at fair prices. No brands, no fuss.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-minimal-black mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/categories/kitchen" className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
                  Kitchen
                </Link>
              </li>
              <li>
                <Link href="/categories/bathroom" className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
                  Bathroom
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-minimal-black mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-minimal-grey-medium hover:text-minimal-black transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-minimal-grey-medium text-center">
            © 2024 eCENTtials. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-6">
            Everyday Essentials.
            <br />
            Simplified.
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Quality household products without the brand markup. 
            No fancy packaging, no marketing fluff—just essentials that work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="inline-block px-6 py-3 text-sm font-light text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-200">
              Shop Essentials
            </Link>
            <Link href="/about" className="inline-block px-6 py-3 text-sm font-light text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

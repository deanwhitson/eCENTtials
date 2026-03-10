import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-light text-gray-900 mb-6">
            About eCENTtials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Essential products without the expensive extras. We've removed branding, 
            marketing, and fancy packaging so you can pay less for everyday household items.
          </p>
        </div>

        {/* Philosophy Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              The Problem with Modern Shopping
            </h2>
          </div>
          
          <div className="bg-gray-50 border border-gray-200 p-12 rounded-lg mb-12">
            <div className="text-center mb-8">
              <p className="text-lg text-gray-900 font-light mb-4">
                Modern supermarkets spend huge amounts of money on:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-lg font-light text-gray-900 mb-2">
                    Marketing
                  </h3>
                  <p className="text-gray-600">
                    Expensive advertising campaigns that get passed to consumers
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-light text-gray-900 mb-2">
                    Branding
                  </h3>
                  <p className="text-gray-600">
                    Premium pricing for recognizable brand names
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-light text-gray-900 mb-2">
                    Packaging
                  </h3>
                  <p className="text-gray-600">
                    Fancy boxes and designs that end up in the trash
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              The eCENTtials Solution
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white border border-gray-200 p-8 rounded-lg">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                Minimal Impact
              </h3>
              <p className="text-gray-600">
                Simple packaging means less waste and a smaller environmental footprint.
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-8 rounded-lg">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                Guaranteed Quality
              </h3>
              <p className="text-gray-600">
                If you're not satisfied, we'll make it right. No questions asked.
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-8 rounded-lg">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                Simple Shopping
              </h3>
              <p className="text-gray-600">
                No confusing product lines or upsells. Just what you need, clearly presented.
              </p>
            </div>
          </div>
        </div>

        <section className="text-center bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-light text-gray-900 mb-4">
            Join the Movement
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Thousands of customers have already discovered the smarter way to shop for household 
            essentials. When you choose eCENTtials, you're not just saving money—you're supporting 
            a more sustainable, honest approach to commerce.
          </p>
          <Link href="/products" className="inline-block px-6 py-3 text-sm font-light text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors duration-200">
            Start Shopping
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}

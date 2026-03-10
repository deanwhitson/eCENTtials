import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { notFound } from 'next/navigation'
import { getProductById, products } from '@/data/products'
import { Product } from '@/types'
import { formatPriceWithSymbol } from '@/lib/currency'

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(parseInt(params.id))
  
  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-minimal-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="aspect-square bg-white border border-gray-300 flex items-center justify-center relative">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-48 h-48 object-contain"
            />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-white/90 backdrop-blur-sm border border-gray-200 px-3 py-2 text-center rounded-md shadow-sm">
                <span className="text-xs text-gray-600 font-light">
                  Unbranded to save you money
                </span>
              </div>
            </div>
          </div>
          
          {/* Product Information */}
          <div className="space-y-6">
            {/* Category */}
            <div>
              <span className="text-xs text-minimal-grey-medium uppercase tracking-wide">
                {product.category}
              </span>
            </div>
            
            {/* Product Name */}
            <h1 className="text-3xl font-light text-minimal-black">
              {product.name}
            </h1>
            
            {/* Price */}
            <div className="text-3xl font-medium text-minimal-black">
              {formatPriceWithSymbol(product.price)}
            </div>
            
            {/* Size/Weight */}
            {(product.weight || product.size) && (
              <div className="text-lg text-minimal-black">
                {product.weight || product.size}
              </div>
            )}
            
            {/* Description */}
            <p className="text-minimal-grey-medium leading-relaxed text-lg">
              {product.description}
            </p>
            
            {/* eCENTtials Philosophy Note */}
            <div className="bg-minimal-grey p-6 border border-gray-200">
              <p className="text-minimal-black leading-relaxed">
                This product has no branding or fancy packaging. We remove labels and marketing costs so you can pay less.
              </p>
            </div>
            
            {/* Quantity Selector and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-minimal-black">
                  Quantity:
                </label>
                <div className="flex items-center space-x-2">
                  <button className="w-10 h-10 border border-gray-200 hover:border-minimal-black transition-colors">
                    -
                  </button>
                  <span className="w-12 text-center text-lg font-medium">1</span>
                  <button className="w-10 h-10 border border-gray-200 hover:border-minimal-black transition-colors">
                    +
                  </button>
                </div>
              </div>
              
              <button className="w-full btn-primary py-4 text-lg">
                Add to Cart
              </button>
            </div>
            
            {/* Stock Status */}
            <div className="text-sm text-minimal-grey-medium">
              {product.stockQuantity > 0 ? (
                <span className="text-green-600">
                  In Stock ({product.stockQuantity} available)
                </span>
              ) : (
                <span className="text-red-600">Out of Stock</span>
              )}
            </div>
          </div>
        </div>
        
        {/* Product Details Section */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-light text-minimal-black mb-8">
            Product Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-minimal-black mb-4">
                  Features
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-minimal-black mr-3">•</span>
                      <span className="text-minimal-grey-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-minimal-black mb-4">
                  Specifications
                </h3>
                <dl className="space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                      <dt className="text-sm font-medium text-minimal-black capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </dt>
                      <dd className="text-sm text-minimal-grey-medium">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
        
        {/* Related Products */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-light text-minimal-black mb-8">
            Related Products
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 3)
              .map((relatedProduct) => (
                <div key={relatedProduct.id} className="bg-minimal-white border border-gray-200 p-6 hover:border-minimal-black transition-colors cursor-pointer">
                  <div className="aspect-square bg-gray-100 mb-4 flex items-center justify-center">
                    <span className="text-minimal-grey-medium text-sm">
                      Product Image
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium text-minimal-black">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-sm text-minimal-grey-medium">
                      {relatedProduct.description}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xl font-medium text-minimal-black">
                        {formatPriceWithSymbol(relatedProduct.price)}
                      </span>
                      <button className="text-sm text-minimal-black hover:text-minimal-grey-medium transition-colors">
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

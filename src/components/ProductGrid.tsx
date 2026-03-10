import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { getFeaturedProducts } from '@/data/products'

const featuredProducts = getFeaturedProducts(6)

export default function ProductGrid() {
  return (
    <section className="py-16 bg-minimal-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light text-minimal-black mb-4">
            Essential Products
          </h2>
          <p className="text-minimal-grey-medium">
            Everything you need, nothing you don't.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="cursor-pointer">
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  weight={product.weight}
                  size={product.size}
                  stockQuantity={product.stockQuantity}
                />
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center pt-4">
          <p className="text-sm text-gray-500 italic">
            All products are unbranded to save you money.
          </p>
        </div>
        
        <div className="text-center mt-12">
          <Link href="/products" className="btn-secondary">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
